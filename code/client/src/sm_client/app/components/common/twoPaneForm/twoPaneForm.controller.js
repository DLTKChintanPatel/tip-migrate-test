// LINT_TAG 68A21D76FBB5C8AF2A32C600FF25F5AB5298461BC7335BBF6F678B50E86A6AE8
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
        if (this.dataService.getUser()) {
            this.userData = this.dataService.getUser().getUserData();
        }
        this.vari = this.dataService.returnLanguage();
        lrmc = this;
        $log.info("twopane constructor: lrmc = " + lrmc);

        if (!this.vari) {
            $scope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
            });
        }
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
        this.langOK = params.OK ? params.OK : this.pagescope.vari[0].OK;
        this.langCancel = params.CANCEL ? params.CANCEL : this.pagescope.vari[0].CANCEL;
        this.scrapStatusBySerial = params.scrapStatusBySerial ? params.scrapStatusBySerial : {};
        this.hasDestroyedSerial = false;
        for (let key in this.scrapStatusBySerial) {
            this.hasDestroyedSerial = this.hasDestroyedSerial ? this.hasDestroyedSerial : this.scrapStatusBySerial[key];
        }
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