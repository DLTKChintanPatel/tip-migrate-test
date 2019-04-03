// LINT_TAG 1B43BA57ECAD322B29F80DE4E2565FF39CAF9E8C7DC1F8A35865E58E072EFE0A
'use strict';

class inventoryMasterListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        return [
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'container',
                caption: lang.CONTAINER
            },
            {
                alignment: 'center',
                dataField: 'inventoryStatus',
                caption: lang.INVENTORY_STATUS
            },
            {
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang.STORAGE_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateOfInventory',
                caption: lang.DATE_OF_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'receivedBy',
                caption: lang.RECEIVED_BY
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption: lang.PLANNER
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: lang.BUYER
            },
            {
                alignment: 'center',
                dataField: 'shelfLife',
                caption: lang.SHELF_LIFE
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                caption: lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                alignment: 'center',
                dataField: 'requalificationPeformed',
                caption: lang.REQUALIFICATION_PERFORMED
            },
            {
                alignment: 'center',
                dataField: 'requalificationLimit',
                caption: lang.REQUALIFICATION_LIMIT
            },
            {
                alignment: 'center',
                dataField: 'receiverNumber',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'inspectedBy',
                caption: lang.INSPECTED_BY
            },
            {
                alignment: 'center',
                dataField: 'receiverDisposition',
                caption: lang.RECEIVER_DISPOSITION
            },
            {
                alignment: 'center',
                dataField: 'certificateNumber',
                caption: lang.CERTIFICATE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'preReleaseNumber',
                caption: lang.PRE_RELEASE_NUMBER
            },
        ];
    }

    static factory(dataService, $compile, $scope) {
        return new inventoryMasterListService(dataService, $compile, $scope);
    }
}

inventoryMasterListService.factory.$inject = ['dataService'];
export default inventoryMasterListService;
