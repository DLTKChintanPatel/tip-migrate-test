'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class ZoomZoomImageController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        super( 'ZoomZoomImageController', dataService, $state, $q, $scope );
        this.name = 'zoomZoomImage';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
        this.zoom = 1;
        this.expanded = false;
        this.isVisible = true;
        this.activate();
    }

    activate() {
        if (!this.visableimage) {
            //transparent image so null is not thrown
            this.visableimage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
            this.isVisible = false;
        }
        $( "#sfeInstructionImageDiv" ).draggable( {
            "handle": 'img',
        } );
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
        $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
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
        $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOne() {
        this.zoom = 1;
        $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomFit() {
        let h;
        h = this.visableimage.naturalHeight;
        $log.info("zoomFit h: ", h);
        if (this.expanded) {
            this.zoom = 1080 / h;
        } else {
            this.zoom = 500 / h;
        }
        $( '#sfeImageDiv' + this.fieldname + ' img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
    }
}

export default ZoomZoomImageController;