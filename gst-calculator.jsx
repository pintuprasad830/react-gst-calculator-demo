import { useState } from "react";

export function GstCalculator() {

    const [amount, setAmount] = useState("");
    const [gst, setGst] = useState(0);
    const [total, setTotal] = useState(0);

    function calculateGST() {

        let price = Number(amount);

        let gstAmount = (price * 18) / 100;

        let finalAmount = price + gstAmount;

        setGst(gstAmount);

        setTotal(finalAmount);
    }

    return (
        <div className="container mt-4">

            <h2>GST Calculator</h2>

            <input
                type="number"
                className="form-control"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <button
                className="btn btn-primary mt-3"
                onClick={calculateGST}
            >
                Calculate GST
            </button>

            <h4 className="mt-3">
                GST (18%) : ₹ {gst}
            </h4>

            <h4>
                Total Amount : ₹ {total}
            </h4>

        </div>
    );
}