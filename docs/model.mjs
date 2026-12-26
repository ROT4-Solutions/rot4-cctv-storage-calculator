export function calculate(c){
 const bounds={cameras:[1,10000],bitrate:[.01,1000],hours:[.1,24],days:[1,3650],activity:[1,100],overhead:[0,100],reserve:[0,95],drive:[.01,1000]};
 for(const [k,[min,max]] of Object.entries(bounds))if(!Number.isFinite(c[k])||c[k]<min||c[k]>max)throw RangeError('Enter values within the supported ranges.');
 if(!Number.isInteger(c.cameras)||!Number.isInteger(c.days))throw RangeError('Camera count and retention days must be whole numbers.');
 const peakMbps=c.cameras*c.bitrate;
 const dailyTB=peakMbps*1e6/8*c.hours*3600*c.activity/100/1e12;
 const baseTB=dailyTB*c.days, recordedTB=baseTB*(1+c.overhead/100),capacityTB=recordedTB/(1-c.reserve/100);
 return {...c,peakMbps,dailyTB,baseTB,recordedTB,capacityTB,capacityTiB:capacityTB*1e12/2**40,driveCount:Math.ceil(capacityTB/c.drive),reserveTB:capacityTB-recordedTB};
}
