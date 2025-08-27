// LINT_TAG DFD13932C80E2E7D9F9274450A4BAE70AED7CC5FBC5CEDAAE8CB9F5CDBB051D6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { OnInit, Component, ElementRef, Input, ViewChild, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { showModal, hideModal } from '../../../utils/htmlComponentUtils';

//Possible module types [AM,CA,CH,DM,GT,IP,NC,RI,SN,TM]
@Component({
  selector: 'tip-two-pane-form',
  templateUrl: './tipTwoPaneForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TipTwoPaneFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter();
    @Output() onCancelClicked = new EventEmitter();
	@ViewChild('twoPaneForm', { static: false }) twoPaneForm: ElementRef;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    title: string;
    itemOneTitle: string;
    itemTwoTitle: string;
    itemOne: any;
    itemTwo: any;
    leftTitle: string;
    rightTitle: string;
    leftItems: any;
    rightItems: any;
    scrapStatusBySerial: any[];
    hasDestroyedSerial: boolean;

	constructor(messageDialogBoxService: MessageDialogBoxService, 
        angularDataService: AngularDataService) {
		this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
    }

    moveItems ( arrayFrom, arrayTo, selectedOpts ) {
        if ( selectedOpts ) {
            for ( let i = 0;i < selectedOpts.length;i++ ) {
                let elementIndex = arrayFrom.indexOf( selectedOpts[i].value );
                if ( elementIndex > -1 ) {
                    arrayTo.push( arrayFrom[elementIndex] );
                    arrayFrom.splice( elementIndex, 1 );
                }
            }
        }
    }

    lToR () {
        let selectedOpts = $( '#leftSide option:selected' );
        this.moveItems( this.leftItems, this.rightItems, selectedOpts );
    }

    lToRall () {
        let selectedOpts = $( '#leftSide option:enabled' );
        this.moveItems( this.leftItems, this.rightItems, selectedOpts );
    }

    rToL () {
        let selectedOpts = $( '#rightSide option:selected' );
        this.moveItems( this.rightItems, this.leftItems, selectedOpts );
    }

    rToLall () {
        let selectedOpts = $( '#rightSide option' );
        this.moveItems( this.rightItems, this.leftItems, selectedOpts );
    }

    inputOption () {
        let found = false;
        let selectedOpts = $( '#rightSide option' ) as any;
        for ( let i = 0; i < selectedOpts.length; i++ ) {
            if ( selectedOpts[i].value == $( '#inputField' ).val() ) {
                let currentMatchingOption = 
                    this.getSelectionWithMatchingOption(selectedOpts, selectedOpts[i].value);                
                this.moveItems( this.rightItems, this.leftItems, currentMatchingOption );
                $( '#inputField' ).val("");
                found = true;
                break;
            }
        }
        if ( found == false ) {
            selectedOpts = $( '#leftSide option' );
            for ( let i = 0; i < selectedOpts.length; i++ ) {
                if ( selectedOpts[i].value == $( '#inputField' ).val() ) {
                    let currentMatchingOption = 
                        this.getSelectionWithMatchingOption(selectedOpts, selectedOpts[i].value);
                    this.moveItems( this.leftItems, this.rightItems, currentMatchingOption );
                    $( '#inputField' ).val("");
                    break;
                }
            }
        }
    }

    getSelectionWithMatchingOption(selectedOpts, value) {
        let currentMatchingOption = lodash.clone(selectedOpts);
        for ( let i = 0; i < currentMatchingOption.length; i++ ) {
            if (currentMatchingOption[i].value == value ) {
                currentMatchingOption = currentMatchingOption.splice(i, 1);
                break;
            }
        }
        return currentMatchingOption;
    }

    setup ( params: TipTwoPaneFormParamType ) {
        this.title = params.title;
        this.itemOneTitle = params.itemOneTitle;
        this.itemOne = params.itemOne;
        this.itemTwoTitle = params.itemTwoTitle;
        this.itemTwo = params.itemTwo;
        this.leftTitle = params.leftTitle;
        this.leftItems = params.leftItems;
        this.rightTitle = params.rightTitle;
        this.rightItems = params.rightItems;
        this.scrapStatusBySerial = params?.scrapStatusBySerial ? params.scrapStatusBySerial : [];
        this.hasDestroyedSerial = this.scrapStatusBySerial.length > 0;
    }

    sendResult () {
        if (this.onOkClicked) {
            this.onOkClicked.emit();
        }
        hideModal(this.twoPaneForm.nativeElement);
    }

    openTwoPaneForm ( params: TipTwoPaneFormParamType ) {
        // TODO: Fix hlog usage - $log.info("tipTwoPane open");
        showModal(this.twoPaneForm.nativeElement);
        this.setup( params );
    }

    cancelTwoPane() {
        if (this.onCancelClicked) {
            this.onCancelClicked.emit();
        }
        hideModal(this.twoPaneForm.nativeElement);
    }

}

export type TipTwoPaneFormParamType = {
    title: string;
    itemOneTitle: string;
    itemTwoTitle: string;
    itemOne: any;
    itemTwo: any;
    leftTitle: string;
    rightTitle: string;
    leftItems: any;
    rightItems: any;
    scrapStatusBySerial?: any;
    hasDestroyedSerial?: boolean;
    minLeft?: number;   // No use case found in the directive, kept for matching legacy code
    minRight?: number;  // No use case found in the directive, kept for matching legacy code
}// Missing CommonModule export
