'use strict';
import $log from 'hlog';
import { OnInit, AfterViewInit, OnChanges, SimpleChanges, Component, ElementRef, Input, ViewChild, input } from "@angular/core";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DomSanitizer } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tip-zoom-zoom-image',
  templateUrl: './tipZoomZoomImage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TipZoomZoomImageComponent implements OnInit, AfterViewInit, OnChanges {
    lang = input<any>();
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

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['visibleImage'] && !changes['visibleImage'].firstChange) {
            this.activate();
        }
    }

    activate() {
        if (!this.visibleImage) {
            //transparent image so null is not thrown
            this.visibleImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
            this.isVisible = false;
        }
        this.imageSrc = this.sanitizer.bypassSecurityTrustResourceUrl('data:image/*;base64, '+this.visibleImage+'');

        ($(this.sfeInstructionImageDiv) as any).draggable({ "handle": 'img' });
        $log.info("isVisible: ", this.isVisible);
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
        this.applyZoom();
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
        this.applyZoom();
    }

    zoomOne() {
        this.zoom = 1;
        this.applyZoom();
    }

    zoomFit() {
        let h = this.visibleImage.naturalHeight;
        $log.info("zoomFit h: ", h);
        if (this.expanded) {
            this.zoom = 1080 / h;
        } else {
            this.zoom = 500 / h;
        }
        this.applyZoom();
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
    }

    applyZoom() {
        $( '#sfeImageDiv' + this.fieldName + ' img' ).css({
            'transform': 'scale(' + this.zoom + ')',
            'transform-origin': 'left top'
        });
    }
}
