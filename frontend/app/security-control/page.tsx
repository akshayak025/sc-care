"use client";

import { useState, useEffect } from "react";

export default function SecurityControlPage() {

  // ACCESS CODES

  const [ownerCode, setOwnerCode] = useState("OWNERACCESS2026");

  const [ceoCode, setCeoCode] = useState("CEOACCESS2026");

  const [managerCode, setManagerCode] = useState("MANAGERACCESS2026");

  const [staffCode, setStaffCode] = useState("STAFFACCESS2026");

  // LOGIN PASSWORDS

  const [ownerPassword, setOwnerPassword] = useState("owner123");

  const [ceoPassword, setCeoPassword] = useState("ceo123");

  const [managerPassword, setManagerPassword] = useState("manager123");

  const [staffPassword, setStaffPassword] = useState("staff123");

  // SECURITY MOBILE

  const [securityMobile, setSecurityMobile] = useState("7219975025");

  // OTP SYSTEM

  const [selectedRole, setSelectedRole] = useState("");

  const [otpSent, setOtpSent] = useState(false);

  const [enteredOtp, setEnteredOtp] = useState("");

  const [generatedOtp, setGeneratedOtp] = useState("");

  const [verifiedRole, setVerifiedRole] = useState("");

  const [timer, setTimer] = useState(60);

  // GENERATE OTP

  const generateOtp = () => {

    return Math.floor(100000 + Math.random() * 900000).toString();

  };

  // TIMER SYSTEM

  useEffect(() => {

    let interval: NodeJS.Timeout;

    if (otpSent && timer > 0) {

      interval = setInterval(() => {

        setTimer((prev) => prev - 1);

      }, 1000);

    }

    return () => clearInterval(interval);

  }, [otpSent, timer]);

  // LOAD SAVED ACCESS CODES + PASSWORDS

  useEffect(() => {

    const savedOwnerCode =
      localStorage.getItem("ownerCode");

    const savedCeoCode =
      localStorage.getItem("ceoCode");

    const savedManagerCode =
      localStorage.getItem("managerCode");

    const savedStaffCode =
      localStorage.getItem("staffCode");

    if (savedOwnerCode)
      setOwnerCode(savedOwnerCode);

    if (savedCeoCode)
      setCeoCode(savedCeoCode);

    if (savedManagerCode)
      setManagerCode(savedManagerCode);

    if (savedStaffCode)
      setStaffCode(savedStaffCode);

    // PASSWORDS

    const savedOwnerPassword =
      localStorage.getItem("ownerPassword");

    const savedCeoPassword =
      localStorage.getItem("ceoPassword");

    const savedManagerPassword =
      localStorage.getItem("managerPassword");

    const savedStaffPassword =
      localStorage.getItem("staffPassword");

    if (savedOwnerPassword)
      setOwnerPassword(savedOwnerPassword);

    if (savedCeoPassword)
      setCeoPassword(savedCeoPassword);

    if (savedManagerPassword)
      setManagerPassword(savedManagerPassword);

    if (savedStaffPassword)
      setStaffPassword(savedStaffPassword);

  }, []);

  // SEND OTP

  const handleSendOtp = (role: string) => {

    const otp = generateOtp();

    setGeneratedOtp(otp);

    setSelectedRole(role);

    setOtpSent(true);

    setEnteredOtp("");

    setVerifiedRole("");

    setTimer(60);

    alert(`OTP Sent Successfully\nOTP: ${otp}`);

  };

  // VERIFY OTP

  const handleVerifyOtp = () => {

    if (timer <= 0) {

      alert("OTP Expired");

      return;

    }

    if (enteredOtp === generatedOtp) {

      setVerifiedRole(selectedRole);

      alert("OTP Verified Successfully");

      setOtpSent(false);

      setEnteredOtp("");

      setGeneratedOtp("");

    }

    else {

      alert("Wrong OTP");

    }

  };

  // SAVE ACCESS CODES

  const handleSaveOwnerCode = () => {

    localStorage.setItem(
      "ownerCode",
      ownerCode
    );

    alert("Owner Access Code Updated");

  };

  const handleSaveCeoCode = () => {

    localStorage.setItem(
      "ceoCode",
      ceoCode
    );

    alert("CEO Access Code Updated");

  };

  const handleSaveManagerCode = () => {

    localStorage.setItem(
      "managerCode",
      managerCode
    );

    alert("Manager Access Code Updated");

  };

  const handleSaveStaffCode = () => {

    localStorage.setItem(
      "staffCode",
      staffCode
    );

    alert("Staff Access Code Updated");

  };

  // SAVE PASSWORDS

  const handleSaveOwnerPassword = () => {

    localStorage.setItem(
      "ownerPassword",
      ownerPassword
    );

    alert("Owner Password Updated");

  };

  const handleSaveCeoPassword = () => {

    localStorage.setItem(
      "ceoPassword",
      ceoPassword
    );

    alert("CEO Password Updated");

  };

  const handleSaveManagerPassword = () => {

    localStorage.setItem(
      "managerPassword",
      managerPassword
    );

    alert("Manager Password Updated");

  };

  const handleSaveStaffPassword = () => {

    localStorage.setItem(
      "staffPassword",
      staffPassword
    );

    alert("Staff Password Updated");

  };

  return (

    <main className="min-h-screen bg-[#050816] text-white p-10 relative overflow-hidden">

      {/* BACKGROUND */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[140px] rounded-full"></div>

      {/* HEADER */}

      <div className="relative z-10">

        <h1 className="text-6xl font-bold text-cyan-400">
          Security Control Center
        </h1>

        <p className="text-gray-300 mt-4 text-lg">
          Owner private enterprise security management system.
        </p>

        <div className="mt-8 bg-white/5 border border-cyan-500/20 rounded-2xl px-6 py-4 text-gray-300 backdrop-blur-xl inline-block">
          Security Mobile: +91 ******{securityMobile.slice(-4)}
        </div>

      </div>

      {/* CARDS */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-16 relative z-10">

        {/* OWNER */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-300">
            Owner Access
          </h2>

          <input
            type="password"
            value={ownerCode}
            onChange={(e) => setOwnerCode(e.target.value)}
            className="w-full mt-6 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <input
            type="password"
            value={ownerPassword}
            onChange={(e) => setOwnerPassword(e.target.value)}
            placeholder="Owner Login Password"
            className="w-full mt-4 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <button
            onClick={() => handleSendOtp("owner")}
            className="w-full mt-4 bg-cyan-500 text-black font-bold py-4 rounded-xl"
          >
            Send OTP
          </button>

          {selectedRole === "owner" && otpSent && (

            <div className="mt-4 flex flex-col gap-4">

              <div className="text-yellow-300">
                OTP Expires In: {timer}s
              </div>

              <input
                type="password"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
              />

              <button
                onClick={handleVerifyOtp}
                className="bg-green-500 text-black font-bold py-4 rounded-xl"
              >
                Verify OTP
              </button>

              <button
                onClick={handleSaveOwnerCode}
                disabled={verifiedRole !== "owner"}
                className="bg-cyan-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Owner Code
              </button>

              <button
                onClick={handleSaveOwnerPassword}
                disabled={verifiedRole !== "owner"}
                className="bg-yellow-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Owner Password
              </button>

            </div>

          )}

        </div>

        {/* CEO */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-300">
            CEO Access
          </h2>

          <input
            type="password"
            value={ceoCode}
            onChange={(e) => setCeoCode(e.target.value)}
            className="w-full mt-6 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <input
            type="password"
            value={ceoPassword}
            onChange={(e) => setCeoPassword(e.target.value)}
            placeholder="CEO Login Password"
            className="w-full mt-4 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <button
            onClick={() => handleSendOtp("ceo")}
            className="w-full mt-4 bg-cyan-500 text-black font-bold py-4 rounded-xl"
          >
            Send OTP
          </button>

          {selectedRole === "ceo" && otpSent && (

            <div className="mt-4 flex flex-col gap-4">

              <div className="text-yellow-300">
                OTP Expires In: {timer}s
              </div>

              <input
                type="password"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
              />

              <button
                onClick={handleVerifyOtp}
                className="bg-green-500 text-black font-bold py-4 rounded-xl"
              >
                Verify OTP
              </button>

              <button
                onClick={handleSaveCeoCode}
                disabled={verifiedRole !== "ceo"}
                className="bg-cyan-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update CEO Code
              </button>

              <button
                onClick={handleSaveCeoPassword}
                disabled={verifiedRole !== "ceo"}
                className="bg-yellow-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update CEO Password
              </button>

            </div>

          )}

        </div>

        {/* MANAGER */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-300">
            Manager Access
          </h2>

          <input
            type="password"
            value={managerCode}
            onChange={(e) => setManagerCode(e.target.value)}
            className="w-full mt-6 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <input
            type="password"
            value={managerPassword}
            onChange={(e) => setManagerPassword(e.target.value)}
            placeholder="Manager Login Password"
            className="w-full mt-4 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <button
            onClick={() => handleSendOtp("manager")}
            className="w-full mt-4 bg-cyan-500 text-black font-bold py-4 rounded-xl"
          >
            Send OTP
          </button>

          {selectedRole === "manager" && otpSent && (

            <div className="mt-4 flex flex-col gap-4">

              <div className="text-yellow-300">
                OTP Expires In: {timer}s
              </div>

              <input
                type="password"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
              />

              <button
                onClick={handleVerifyOtp}
                className="bg-green-500 text-black font-bold py-4 rounded-xl"
              >
                Verify OTP
              </button>

              <button
                onClick={handleSaveManagerCode}
                disabled={verifiedRole !== "manager"}
                className="bg-cyan-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Manager Code
              </button>

              <button
                onClick={handleSaveManagerPassword}
                disabled={verifiedRole !== "manager"}
                className="bg-yellow-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Manager Password
              </button>

            </div>

          )}

        </div>

        {/* STAFF */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-cyan-300">
            Staff Access
          </h2>

          <input
            type="password"
            value={staffCode}
            onChange={(e) => setStaffCode(e.target.value)}
            className="w-full mt-6 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <input
            type="password"
            value={staffPassword}
            onChange={(e) => setStaffPassword(e.target.value)}
            placeholder="Staff Login Password"
            className="w-full mt-4 bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
          />

          <button
            onClick={() => handleSendOtp("staff")}
            className="w-full mt-4 bg-cyan-500 text-black font-bold py-4 rounded-xl"
          >
            Send OTP
          </button>

          {selectedRole === "staff" && otpSent && (

            <div className="mt-4 flex flex-col gap-4">

              <div className="text-yellow-300">
                OTP Expires In: {timer}s
              </div>

              <input
                type="password"
                placeholder="Enter OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4"
              />

              <button
                onClick={handleVerifyOtp}
                className="bg-green-500 text-black font-bold py-4 rounded-xl"
              >
                Verify OTP
              </button>

              <button
                onClick={handleSaveStaffCode}
                disabled={verifiedRole !== "staff"}
                className="bg-cyan-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Staff Code
              </button>

              <button
                onClick={handleSaveStaffPassword}
                disabled={verifiedRole !== "staff"}
                className="bg-yellow-500 disabled:opacity-40 text-black font-bold py-4 rounded-xl"
              >
                Update Staff Password
              </button>

            </div>

          )}

        </div>

      </div>

    </main>

  );

}