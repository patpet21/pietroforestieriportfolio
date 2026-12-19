/** Privacy-conscious client-side conversion event emitter.
 *  Does not transmit events itself or collect names, emails or form contents.
 *  An analytics provider can subscribe later with consent/configuration.
 */
export type AcquisitionEvent =
 'acquisition_home_view'|'retail_demo_view_change'|'retail_calculator_change'|
 'booking_cta_click'|'booking_slot_selected'|'booking_confirmed';
export function trackAcquisition(event:AcquisitionEvent,context:Record<string,string|number|boolean>={}){
 if(typeof window==='undefined')return;
 const detail={event,section:context.section??'portfolio',...context};
 window.dispatchEvent(new CustomEvent('portfolio:conversion',{detail}));
 const layer=(window as Window & {dataLayer?:Array<Record<string,unknown>>}).dataLayer;
 if(Array.isArray(layer))layer.push(detail);
}
