import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf"
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

// Required: point PDF.js to the matching worker bundled with pdfjs-dist
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfViewer({ file = "/sample.pdf" }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  return (
    <div>
      <Document
        file={file}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
      >
        {numPages ? (
          <Page pageNumber={pageNumber} width={720} />
        ) : (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            Loading PDF…
          </div>
        )}
      </Document>

      {numPages && (
        <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <button
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {pageNumber} of {numPages}
          </span>
          <button
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
