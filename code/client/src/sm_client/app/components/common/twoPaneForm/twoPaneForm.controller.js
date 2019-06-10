// LINT_TAG 1537AA27493730C18CF1980199B0834F10F2FDF016E0830F9C01FECE71D3C0F9
'use strict';
import $log from 'hlog';

var parentScope = {};
var lrmc;

//Possible module types [AM,CA,CH,DM,GT,IP,NC,RI,SN,TM]

class TwoPaneFormController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'twoPaneForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        lrmc = this;
        $log.info("twopane constructor: lrmc = " + lrmc);
    }

    moveItems ( arrayFrom, arrayTo, selectedOpts ) {
        let selectedSerials = [];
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
        var selectedOpts = $( '#leftSide option:selected' );
        this.moveItems( this.leftItems, this.rightItems, selectedOpts );
    }

    lToRall () {
        var selectedOpts = $( '#leftSide option:enabled' );
        this.moveItems( this.leftItems, this.rightItems, selectedOpts );
    }

    rToL () {
        var selectedOpts = $( '#rightSide option:selected' );
        this.moveItems( this.rightItems, this.leftItems, selectedOpts );
    }

    rToLall () {
        var selectedOpts = $( '#rightSide option' );
        this.moveItems( this.rightItems, this.leftItems, selectedOpts );
    }

    inputOption () {
        var found = false;
        var selectedOpts = $( '#rightSide option' );
        for ( var i = 0 ;i < selectedOpts.length ;i++ ) {
            if ( selectedOpts[i].value == $( '#inputField' ).val() ) {
                this.moveItems( this.rightItems, this.leftItems, selectedOpts[i] );
                $( '#inputField' ).val( "" );
                break;
            }
        }
        if ( found == false ) {
            selectedOpts = $( '#leftSide option' );
            for ( let i = 0 ;i < selectedOpts.length ;i++ ) {
                if ( selectedOpts[i].value == $( '#inputField' ).val() ) {
                    this.moveItems( this.leftItems, this.rightItems, selectedOpts[i] );
                    $( '#inputField' ).val( "" );
                    break;
                }
            }
        }
    }

    setup ( params, pageScope ) {
        this.parentScope = pageScope;
        this.title = params.title;
        this.itemOneTitle = params.itemOneTitle;
        this.itemOne = params.itemOne;
        this.itemTwoTitle = params.itemTwoTitle;
        this.itemTwo = params.itemTwo;
        this.leftTitle = params.leftTitle;
        this.leftItems = params.leftItems;
        this.rightTitle = params.rightTitle;
        this.rightItems = params.rightItems;
        this.minLeft = params.minLeft;
        this.minRight = params.minRight;
        this.twoPaneCaller = params.twoPaneCaller;
        this.scrapStatusBySerial = params.scrapStatusBySerial ? params.scrapStatusBySerial : {};
    }

    sendResult () {
        this.parentScope.twoPaneDone.call ( this.parentScope );
        angular.element( "#twoPaneForm" ).modal( "hide" );
    }
}

export function openTwoPaneForm ( pageScope, params ) {
    parentScope = pageScope;
    $log.info("twopane open function: lrmc = " + lrmc);
    lrmc.setup( params, pageScope );
}

export default TwoPaneFormController;