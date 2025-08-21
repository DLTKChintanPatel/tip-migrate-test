import { Directive, ElementRef, HostListener, Input } from "@angular/core";
import { NgControl } from "@angular/forms";

@Directive({
    selector: 'input[makeValidFloatingPointData]',
    standalone: false
})
export class MakeValidFloatingPointData {
	vari: any;
	@Input() integerLen: number;
	@Input() floatLen: number;

	constructor(private element: ElementRef, private control: NgControl){
	}

	@HostListener('input', ['$event']) onInput() {
        this.makeValidFloatingPoint();
    }

	private makeValidFloatingPoint(): void {
		
		if (this.integerLen && this.floatLen != null) {
			let originalData = this.element.nativeElement.value;
			let negative = false;
			if(originalData.startsWith('-')){
				negative = true;
				originalData = originalData.slice(1);
			}
			let integerVal = "", partialVal = "";
			let indexOfPoint = originalData.indexOf(".");
			let list = originalData.split(".");
			if (indexOfPoint != 0) {
				integerVal = list[0].substr(0, Math.min(this.integerLen, list[0].length));
			}
			if (indexOfPoint != -1 && (indexOfPoint + 1) != originalData.length) {
				partialVal = list[1].substr(0, Math.min(this.floatLen, list[1].length));
			}
			let finalData = (indexOfPoint != -1 && this.floatLen > 0) ? integerVal + "." + partialVal : integerVal;
			if (negative){
				finalData = "-" + finalData;
			}
			
			this.control.control.setValue(finalData);
		}
	}
}