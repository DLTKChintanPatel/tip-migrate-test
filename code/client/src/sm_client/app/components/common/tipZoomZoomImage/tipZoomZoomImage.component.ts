'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'tip-zoom-zoom-image',
  templateUrl: './tipZoomZoomImage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TipZoomZoomImageComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() fieldName: any;
    @Input() visibleImage: any;
    @ViewChild("sfeInstructionImageDiv") sfeInstructionImageDiv: ElementRef;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    zoom: number = 1;
    expanded: boolean = false;
    isVisible: boolean = true;
    imageSrc: any;
    sanitizer: DomSanitizer;

    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, snaitizer: DomSanitizer) {
		this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
        this.sanitizer = snaitizer;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.zoom = 1;
        this.expanded = false;
        this.isVisible = true;
    }

    ngAfterViewInit(): void {
        this.activate();
    }

    activate() {
        if (!this.visibleImage) {
            //transparent image so null is not thrown
            this.visibleImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
            this.isVisible = false;
        }
        this.imageSrc = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.visibleImage+'');
        
        ($(this.sfeInstructionImageDiv) as any).draggable({ "handle": 'img' });
        // TODO: Fix hlog usage - $log.info("isVisible: ", this.isVisible);
    }

    zoomIn () {
        if (this.zoom >= 1) {
            this.zoom++;
        } else {
            this.zoom = this.zoom + 0.1;
            if (this.zoom > 1) {
                this.zoom = 1;
            }
        }
        $( '#sfeImageDiv' + this.fieldName + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 1 ) {
            this.zoom--;
            if (this.zoom < 1) {
                this.zoom = 1;
            }
        } else if (this.zoom > 0.1) {
            this.zoom = this.zoom - 0.1;
        }
        $( '#sfeImageDiv' + this.fieldName + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOne() {
        this.zoom = 1;
        $( '#sfeImageDiv' + this.fieldName + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomFit() {
        let h = this.visibleImage.naturalHeight;
        // TODO: Fix hlog usage - $log.info("zoomFit h: ", h);
        if (this.expanded) {
            this.zoom = 1080 / h;
        } else {
            this.zoom = 500 / h;
        }
        $( '#sfeImageDiv' + this.fieldName + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
    }
}
