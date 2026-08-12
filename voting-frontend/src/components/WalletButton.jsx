function WalletButton({ connect, account }) {

    const shortAddress =
        account &&
        account.substring(0,6) +
        "..." +
        account.substring(account.length-4);

    return (

        <div>

            {

                account ?

                <div className="space-y-2">

                    <p className="text-green-600 font-bold">

                        🦊 MetaMask Connected

                    </p>

                    <div className="bg-gray-100 rounded-lg px-4 py-2 inline-block">

                        {shortAddress}

                    </div>

                </div>

                :

                <button
                    onClick={connect}
                    className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg"
                >

                    Connect Wallet

                </button>

            }

        </div>

    );

}

export default WalletButton;