import CvDocument from "./CvDocument";

export default function CvExportTemplate() {
  return (
    <div
      id="hidden-cv-export-container"
      aria-hidden="true"
      style={{
        position: "fixed",
        left: "-9999px",
        top: 0,
        width: "794px",
        zIndex: -9999,
        pointerEvents: "none",
        opacity: 1,
        backgroundColor: "#ffffff"
      }}
    >
      <div id="cv-export-sheet" style={{ width: "794px", backgroundColor: "#ffffff" }}>
        <CvDocument />
      </div>
    </div>
  );
}
