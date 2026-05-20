"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function AdminLoginPage() {

  const router = useRouter();

  const [showStep2, setShowStep2] = useState(false);

  const [selectedRole, setSelectedRole] = useState("");

  const [accessCode, setAccessCode] = useState("");

  // ACCESS CODES

const [ownerAccessCode, setOwnerAccessCode] = useState("");

const [ceoAccessCode, setCeoAccessCode] = useState("");

const [managerAccessCode, setManagerAccessCode] = useState("");

const [staffAccessCode, setStaffAccessCode] = useState("");

// LOAD SECURITY CODES

useEffect(() => {

  const savedOwnerCode =
    localStorage.getItem("ownerCode") || "OWNERACCESS2026";

  const savedCeoCode =
    localStorage.getItem("ceoCode") || "CEOACCESS2026";

  const savedManagerCode =
    localStorage.getItem("managerCode") || "MANAGERACCESS2026";

  const savedStaffCode =
    localStorage.getItem("staffCode") || "STAFFACCESS2026";

  setOwnerAccessCode(savedOwnerCode);

  setCeoAccessCode(savedCeoCode);

  setManagerAccessCode(savedManagerCode);

  setStaffAccessCode(savedStaffCode);

}, []);
  const [staffId, setStaffId] = useState("");

  const [personalPassword, setPersonalPassword] = useState("");

  // STEP 1

  const handleContinue = () => {

    if (

      (selectedRole === "owner" &&
        accessCode === ownerAccessCode) ||

      (selectedRole === "ceo" &&
        accessCode === ceoAccessCode) ||

      (selectedRole === "manager" &&
        accessCode === managerAccessCode) ||

      (selectedRole === "staff" &&
        accessCode === staffAccessCode)

    ) {

      setShowStep2(true);

    } else {

      alert("Wrong Security Access Code");

    }

  };

  // STEP 2

  const handleVerifyAccess = () => {

    // OWNER LOGIN

    if (
      selectedRole === "owner" &&
      staffId === "OWNER001" &&
      personalPassword === "owner123"
    ) {

      router.push("/owner-panel");

    }

    // CEO LOGIN

    else if (
      selectedRole === "ceo" &&
      staffId === "CEO001" &&
      personalPassword === "ceo123"
    ) {

      router.push("/ceo-panel");

    }

    // STAFF MANAGER LOGIN

    else if (
      selectedRole === "manager" &&
      staffId === "MANAGER001" &&
      personalPassword === "manager123"
    ) {

      router.push("/staff-manager-panel");

    }

    // STAFF LOGIN

    else if (
      selectedRole === "staff" &&
      staffId === "STAFF001" &&
      personalPassword === "staff123"
    ) {

      router.push("/staff-panel");

    }

    else {

      alert("Invalid Staff ID or Password");

    }

  };

  return (

    <main className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6 py-20 relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

      {/* Login Card */}

      <div className="w-full max-w-xl bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 relative z-10">

        {/* Heading */}

        <h1 className="text-5xl font-bold text-center text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]">
          Secure Access
        </h1>

        <h2 className="text-4xl font-bold text-center text-cyan-300 mt-2">
          Gateway
        </h2>

        <p className="text-center text-gray-300 mt-5">
          Private multi-level access system for SC Care Industries management.
        </p>

        {/* STEP 1 */}

        <div className="mt-10 flex flex-col gap-5">

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="bg-black/30 border border-cyan-500/20 rounded-2xl px-4 py-4 outline-none focus:border-cyan-400 text-white"
          >

            <option value="">
              Select Access Role
            </option>

            <option value="owner">
              Owner
            </option>

            <option value="ceo">
              CEO
            </option>

            <option value="manager">
              Staff Manager
            </option>

            <option value="staff">
              Staff
            </option>

          </select>

          <input
            type="password"
            placeholder="Enter Security Access Code"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4 outline-none focus:border-cyan-400"
          />

          <button
            onClick={handleContinue}
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-2xl shadow-lg shadow-cyan-500/40 transition-all duration-300"
          >
            Continue
          </button>

        </div>

        {/* STEP 2 */}

        {showStep2 && (

          <div className="mt-10 border-t border-cyan-500/20 pt-10">

            <h2 className="text-3xl font-bold text-cyan-400 text-center">
              Step 2 Verification
            </h2>

            <p className="text-center text-gray-400 mt-2">
              Verify your staff ID and personal password.
            </p>

            <div className="mt-8 flex flex-col gap-5">

              <input
                type="text"
                placeholder="Enter Staff ID"
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="password"
                placeholder="Enter Personal Password"
                value={personalPassword}
                onChange={(e) => setPersonalPassword(e.target.value)}
                className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4 outline-none focus:border-cyan-400"
              />

              <button
                onClick={handleVerifyAccess}
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-2xl shadow-lg shadow-cyan-500/40 transition-all duration-300"
              >
                Verify Access
              </button>

            </div>

          </div>

        )}

      </div>

    </main>

  );

}