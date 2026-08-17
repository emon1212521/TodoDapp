import { useEffect, useState } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [chainId, setChainId] = useState("");

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);

      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const network = await provider.getNetwork();

      setWalletAddress(address);
      setChainId(network.chainId.toString());

    } catch (error) {
      console.error("Connection failed:", error);
    }
  };

  const checkWallet = async () => {
    if (!window.ethereum) return;

    const provider = new ethers.BrowserProvider(window.ethereum);

    const accounts = await provider.send("eth_accounts", []);

    if (accounts.length > 0) {
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      const network = await provider.getNetwork();

      setWalletAddress(address);
      setChainId(network.chainId.toString());
    }
  };


  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setWalletAddress("");
      setChainId("");
    } else {
      setWalletAddress(accounts[0]);
    }
  };


  useEffect(() => {
    checkWallet();

    if (!window.ethereum) return;

    window.ethereum.on(
      "accountsChanged",
      handleAccountsChanged
    );

    return () => {
      window.ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
      );
    };
  }, []);

  return (
    <div className="w-full h-15 py-2 bg-[#111827] px-10 flex justify-between items-center">
    <div>
      {!walletAddress ? (
        <button className="py-1 text-white font-semibold rounded-2xl px-3 bg-blue-700 cursor-pointer" onClick={connectWallet}>
          Connect Wallet
        </button>
      ) : (
        <div>
          <p className="text-amber-400">
            {" "}
            {walletAddress.slice(0, 6)}...
            {walletAddress.slice(-4)}
          </p>
        </div>
      )}
    </div>
    <div>
        <h1 className="font-bold text-white text-2xl">Todo<span className="text-blue-500">Dapp</span></h1>
    </div>
    </div>
  );
};

export default ConnectWallet;

