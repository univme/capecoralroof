import { ImageResponse } from "next/og";
export const size = { width:512, height:512 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"#090909"}}>
      <div style={{width:360,height:360,display:"flex",alignItems:"center",justifyContent:"center",background:"#d71920",color:"white",fontSize:106,fontWeight:900,letterSpacing:"-12px"}}>CCR</div>
    </div>,
    size
  );
}
