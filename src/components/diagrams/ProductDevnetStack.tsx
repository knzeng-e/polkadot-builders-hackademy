export default function ProductDevnetStack() {
    return (
        <figure className="diagram devnet-stack-diagram">
            <figcaption className="diagram-caption">
                One Product, one host boundary, three specialised chains
            </figcaption>
            <svg
                viewBox="0 0 720 330"
                className="diagram-svg"
                role="img"
                aria-labelledby="devnet-stack-title devnet-stack-description"
            >
                <title id="devnet-stack-title">Polkadot Products Devnet architecture</title>
                <desc id="devnet-stack-description">
                    A static Product runs inside a Polkadot host. The Product SDK connects it to
                    Asset Hub for contracts and domains, People for identity, and Bulletin for storage.
                </desc>

                <rect x="208" y="12" width="304" height="58" rx="14" className="d-box d-box--app" />
                <text x="360" y="38" className="d-label d-label--app">Your static Product</text>
                <text x="360" y="57" className="d-label d-label--sub">React · TypeScript · HTML/CSS</text>

                <line x1="360" y1="70" x2="360" y2="102" className="d-arrow" markerEnd="url(#devnet-arrow)" />

                <rect x="140" y="104" width="440" height="62" rx="14" className="d-box d-box--host" />
                <text x="360" y="130" className="d-label">Polkadot host</text>
                <text x="360" y="150" className="d-label d-label--sub">
                    accounts · permissions · signing · routed chain access
                </text>

                <line x1="360" y1="166" x2="360" y2="196" className="d-arrow" markerEnd="url(#devnet-arrow)" />

                <rect x="230" y="198" width="260" height="48" rx="12" className="d-box d-box--sdk" />
                <text x="360" y="218" className="d-label">@parity/product-sdk</text>
                <text x="360" y="236" className="d-label d-label--sub">typed Product APIs</text>

                <line x1="292" y1="246" x2="145" y2="276" className="d-arrow-soft" />
                <line x1="360" y1="246" x2="360" y2="276" className="d-arrow-soft" />
                <line x1="428" y1="246" x2="575" y2="276" className="d-arrow-soft" />

                <rect x="28" y="276" width="220" height="46" rx="12" className="d-box d-box--network" />
                <text x="138" y="296" className="d-label d-label--network">Asset Hub</text>
                <text x="138" y="314" className="d-label d-label--sub">contracts · assets · DotNS</text>

                <rect x="250" y="276" width="220" height="46" rx="12" className="d-box d-box--network" />
                <text x="360" y="296" className="d-label d-label--network">People</text>
                <text x="360" y="314" className="d-label d-label--sub">identity · personhood · aliases</text>

                <rect x="472" y="276" width="220" height="46" rx="12" className="d-box d-box--network" />
                <text x="582" y="296" className="d-label d-label--network">Bulletin</text>
                <text x="582" y="314" className="d-label d-label--sub">bundles · content-addressed data</text>

                <defs>
                    <marker id="devnet-arrow" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
                        <path d="M0,0 L7,3.5 L0,7 Z" fill="#e6007a" />
                    </marker>
                </defs>
            </svg>
        </figure>
    );
}
