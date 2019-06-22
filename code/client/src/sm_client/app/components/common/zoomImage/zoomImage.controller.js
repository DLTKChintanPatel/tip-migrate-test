// LINT_TAG E2D3A363E3A9D4E8930AC405323CD6FCD4C7A35A6C251DF6E690FC317997336B
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ZoomImageController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'ZoomImageController', dataService, $state, $q, $scope );
        this.name = 'zoomImage';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
        this.zoom = 1;
        this.isVisable = true;
        this.activate();
    }

    activate(){
        if(!this.visableimage){
            //transparent image so null is not thrown
            this.visableimage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=="
            this.isVisable = false;
        }
        $( "#sfeInstructionImageDiv" ).draggable( {
            "handle": 'img',
        } );
    }

    zoomIn () {
        this.zoom++;
        $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

}

export default ZoomImageController;