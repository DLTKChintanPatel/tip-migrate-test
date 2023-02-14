// LINT_TAG 51984756CB49E545C16B72298E09829DEE58F356B51A6DF4527BAE306026DFFF
'use strict';
import {Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import baseComponentController from '../../baseComponent.controller';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
    selector: 'tip-crit-rec-measurements-pop-up-angular',
    templateUrl: './critRecMeasurementsPopUp.html'
})
export class TipCritRecMeasurementPopUpComponent extends baseComponentController implements OnInit,OnDestroy{
    @Input() lang: any;
    @Output() onOkClicked= new EventEmitter<any>();
    zoom:number;
    charDimData: charDimDataType;
    moduleType:string;
    attachment:any;
    imageUrl:any;
    @ViewChild('critRecMeasurementPopUp', { static: false }) critRecMeasurementPopUp: ElementRef;
    constructor(public tipSharedService:TipSharedService, public sanitizer: DomSanitizer) {
        super( 'CritRecMeasurementPopUp', tipSharedService.dataService, tipSharedService.uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.name = 'critRecMeasurementPopUp';
        this.setup();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setup() {
        ($(this.critRecMeasurementPopUp.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(this.critRecMeasurementPopUp.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
        $(this.critRecMeasurementPopUp.nativeElement).on('show.bs.modal',  () =>{
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $(this.critRecMeasurementPopUp.nativeElement).on('shown.bs.modal',  () => {
            $(document).off('focusin.modal');
        });

    }

    clearClicked() {
        this.charDimData.actualX = null;
        this.charDimData.actualY = null;
        this.charDimData.truePosition = null;
    }

    okClicked() {
        let data = {
            "truePosition":this.charDimData.truePosition,
            "charDimData":JSON.stringify(this.charDimData)
        }
        // parentScope.recordMeasurementPopUpOkClicked(thisScope.charDimData.truePosition, JSON.stringify(thisScope.charDimData));
        this.onOkClicked.emit(data);
    }

    zoomIn () {
        this.zoom++;
        $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    actualChanged() {
        this.charDimData.truePosition = (2 * Math.sqrt(Math.pow(this.charDimData.actualX, 2) + Math.pow(this.charDimData.actualY, 2))).toFixed(2);
    }

    openCritRecMeasurementPopUp(moduleType, attachment, charDimData) {
        this.attachment = attachment;
        this.moduleType = moduleType;
        this.charDimData = charDimData;
        this.zoom = 1;
        let objectURL = 'data:image/png;base64,' + attachment;
        this.imageUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
        if (this.charDimData.actualX == null) {
            this.clearClicked();
        }
        ($(this.critRecMeasurementPopUp.nativeElement) as any).modal('show');

    }
}

interface charDimDataType{
    "actualX":number,
    "actualY":number,
    "truePosition":string,
    "dimXMin":number,
    "dimYMin":number,
    "dimXMax":number,
    "dimYMax":number
}


