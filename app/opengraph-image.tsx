import { ImageResponse } from "next/og";
export const size = { width:1200, height:630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",background:"#090909",color:"white",position:"relative",overflow:"hidden",padding:68}}>
      <div style={{position:"absolute",right:-100,top:20,width:700,height:500,background:"#d71920",transform:"rotate(-12deg)",clipPath:"polygon(50% 0,100% 48%,83% 66%,50% 30%,15% 68%,0 49%)"}} />
      <div style={{position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",width:720}}>
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <div style={{width:54,height:54,display:"flex",alignItems:"center",justifyContent:"center",background:"#d71920",fontSize:14,fontWeight:900}}>CCR</div>
          <div style={{fontSize:25,fontWeight:900,letterSpacing:"-1px"}}>CAPE CORAL ROOF</div>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
          <div style={{fontSize:72,fontWeight:900,lineHeight:.93,letterSpacing:"-5px"}}>STRONG ROOFS START WITH THE RIGHT LOCAL PRO.</div>
          <div style={{marginTop:24,fontSize:22,color:"rgba(255,255,255,.58)"}}>Southwest Florida roofing connection.</div>
        </div>
      </div>
    </div>,
    size
  );
}
