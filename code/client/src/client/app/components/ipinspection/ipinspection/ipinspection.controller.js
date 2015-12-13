'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpinspectionController extends ComponentController {
    constructor(IpListingService, $state, dataService, $q) {
        super('ipinspection', dataService, $state, $q);
        this.hidden = true;
        this.ipService = IpListingService;
        this.gridConfiguration = null;
        this.results = null;

        this.activate();
    }

    activate() {

        this.gridConfiguration = {
            bindingOptions: {
              dataSource: 'vm.results'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.ipService.getIpInspectionListingColumnDefinitions(),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.navToIpInspectionDetail(e);
            },
            selection: {mode: 'single'},
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ipInspectionStorage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };

        this.getGridAndData();
    }

    getGridAndData() {
        return this.ipService.getIpInspectionListing()
            .then(data => {
                $log.info("Received: ",data);

                if (data.length == 1 || data.length == 0) {
                    $log.info('1 row returned.');
                    this.navToIpInspectionDetail((data.length == 1 ? this.setQueryParms(data) : null));
                }

                else {
                    $log.info('more than 1 row returned.');

                    this.results = data;

                    this.partNumber = data[0].partNumber;
                    this.description = data[0].partDesc;
                    return this.gridConfiguration;
                }
            });
    }

    navToIpInspectionDetail(e) {
        $log.info('navToIpInspectionDetail');
        if (!angular.isObject(e)) {
            this.$state.go("app.ipinspectiondetail");
        }
        else {
            $log.info('else e:' + JSON.stringify(e.data));
            this.partNumber = e.data.partNumber;
            this.description = e.data.partDesc;
            this.$state.go("app.ipinspectiondetail", {data: this.setQueryParms(e.data)});
        }
    }

    setQueryParms(data) {
        let parms = super.getUser().getUserData();

        let serialArr = [];
        serialArr.push(data.serialNum);
        parms.serials = serialArr;
        parms.stepOrder = data.stepOrder;
        parms.subStepOrder = data.stepOrderSub;

        $log.info('Parms for Detail: ' + JSON.stringify(parms));

        return parms;
    }
}

export default IpinspectionController;
