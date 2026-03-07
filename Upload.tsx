import React, { useState } from "react";

const Upload = () => {

    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<string>("");

    // When user selects file
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    // When user clicks upload
    const handleUpload = async () => {

        if (!file) {
            alert("Please select a file first");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await fetch("http://127.0.0.1:5000/predict", {
                method: "POST",
                body: formData
            });

            const data = await response.text();

            setResult(data);

        } catch (error) {
            console.error("Error:", error);
            setResult("Server error");
        }
    };

    return (
        <div style={{ padding: "40px", textAlign: "center" }}>

            <h2>Upload ECG File</h2>

            <input type="file" onChange={handleFileChange} />

            <br /><br />

            <button onClick={handleUpload}>
                Upload & Predict
            </button>

            <div style={{ marginTop: "30px" }}>
                <h3>Result</h3>
                <div dangerouslySetInnerHTML={{ __html: result }} />
            </div>

        </div>
    );
};

export default Upload;