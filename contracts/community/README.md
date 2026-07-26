# Community contract

`@tutorial/community` is the shared Devnet index for lesson discussions.

The contract deliberately stores only coordination metadata:

- the lesson ID;
- the post author;
- the Bulletin CID that points to the post body;
- the post category;
- the creation timestamp;
- the upvote count.

The full message body stays content-addressed on Bulletin. This keeps the
contract small and makes the privacy boundary explicit for learners: publish
only the index on-chain, keep heavier content behind a CID, and make the data
flow inspectable.

Build it from the repository root:

```sh
npm run contracts:build
```

Deploy and install it with the CDM activation flow documented in
`docs/COMMUNITY_SHARED_INDEX.md`.
