#![cfg_attr(not(feature = "abi-gen"), no_main, no_std)]

#[cfg(feature = "abi-gen")]
extern crate alloc;

use alloc::string::String;
use pvm_contract_sdk::{Address, SolStorage, SolType};

#[derive(Clone, Debug, PartialEq, Eq, SolType, SolStorage)]
pub struct CommentEntry {
    pub author: Address,
    pub cid: String,
    pub comment_type: u8,
    pub timestamp: u64,
    pub upvotes: u32,
    pub lesson_id: String,
}

#[pvm_contract_sdk::contract(allocator = "pico", allocator_size = 16384)]
mod community {
    use super::CommentEntry;
    use alloc::{string::String, vec::Vec};
    use core::convert::TryInto;
    use pvm_contract_sdk::{Address, HostApi, Mapping, StorageVec};

    pub struct Community {
        #[slot(0)]
        comments: StorageVec<CommentEntry>,
        #[slot(1)]
        contributions: Mapping<Address, u32>,
    }

    impl Community {
        #[pvm_contract_sdk::constructor]
        pub fn new(&mut self) {}

        #[pvm_contract_sdk::method]
        pub fn post(&mut self, lesson_id: String, cid: String, comment_type: u8) -> u64 {
            let author = self.caller();
            let lesson_index = self.lesson_comment_count(&lesson_id);

            self.comments.push(&CommentEntry {
                author,
                cid,
                comment_type,
                timestamp: self.now_as_u64(),
                upvotes: 0,
                lesson_id,
            });

            let mut contribution = self.contributions.entry(&author);
            let next_count = contribution.get().saturating_add(1);
            contribution.set(&next_count);

            lesson_index
        }

        #[pvm_contract_sdk::method]
        pub fn upvote(&mut self, lesson_id: String, index: u64) {
            let mut lesson_index = 0u64;

            for storage_index in 0..self.comments.len() {
                let mut entry = self.comments.get(storage_index);
                if entry.lesson_id != lesson_id {
                    continue;
                }

                if lesson_index == index {
                    entry.upvotes = entry.upvotes.saturating_add(1);
                    self.comments.set(storage_index, &entry);
                    return;
                }

                lesson_index = lesson_index.saturating_add(1);
            }
        }

        #[pvm_contract_sdk::method]
        pub fn get_comments(&self, lesson_id: String) -> Vec<CommentEntry> {
            let mut entries = Vec::new();

            for entry in self.comments.iter() {
                if entry.lesson_id == lesson_id {
                    entries.push(entry);
                }
            }

            entries
        }

        #[pvm_contract_sdk::method]
        pub fn get_contributions(&self, author: Address) -> u32 {
            self.contributions.get(&author)
        }

        fn lesson_comment_count(&self, lesson_id: &String) -> u64 {
            self.comments
                .iter()
                .filter(|entry| &entry.lesson_id == lesson_id)
                .count()
                .try_into()
                .unwrap_or(u64::MAX)
        }

        fn caller(&self) -> Address {
            let mut caller = [0u8; 20];
            self.host().caller(&mut caller);
            Address(caller)
        }

        fn now_as_u64(&self) -> u64 {
            let mut timestamp = [0u8; 32];
            self.host().now(&mut timestamp);
            u64::from_be_bytes(timestamp[24..32].try_into().unwrap_or([0u8; 8]))
        }
    }
}
