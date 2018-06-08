var topMenu = require('./TopMenu.js');
var sideMenu = require('./SideMenu.js');

var SupplierMaster = function () {
    var self = this;
    self.name = 'SupplierMaster';
    self.url = 'suppliermaster/supplierquery';
    self.title = browser.params.appTitle;

    //Navigation
    self.sm = $('suppliermaster.ng-scope');
    self.queryTab = self.sm.$('li#supplierquery');
    self.generalTab = self.sm.$('li#supplierGeneral');
    self.addressTab = self.sm.$('li#supplierAddress');
    self.ratingHistoryTab = self.sm.$('li#supplierHistory');
    self.surveyResultsTab = self.sm.$('li#supplierSurvey');
    self.qualitativeAnalysisTab = self.sm.$('li#qualitativeAnalysis');
    self.supplierRecoveryTab = self.sm.$('li#supplierRecovery');
    self.processCapabilityTab = self.sm.$('li#supplierProcess');
    self.currentRatingTab = self.sm.$('li#supplierCurrentRating');
    self.statusUpdateTab = self.sm.$('li#supplierStatusUpdate');
    self.reportSetupTab = self.sm.$('li#supplierReportSetup');
    self.partStatusTab = self.sm.$('li#supplierPartStatus');
    self.commodityStatusTab = self.sm.$('li#supplierCommodity');
    self.partCertificationTab = self.sm.$('li#supplierPartCertification');
    self.associatedDocumentsTab = self.sm.$('li#supplierDocuments');
    self.associatedSubtiersTab = self.sm.$('li#supplierSubtiers');

    //Common elements across some or all tabs
    self.plusButton = self.sm.$('button[ng-click="vm.clickAdd()"]');
    self.newButton = self.sm.$('button[ng-click="vm.clearFields()"]');
    self.saveButton = self.sm.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.sm.$('button[ng-click="vm.cancelClick()"]');

    //Query Tab
    self.query = self.sm.$('supplierquery');
        //Query Builder Header
        self.queryBuilder = self.sm.$('div#panel1');
            self.expandCollapseQueryBuilder = self.queryBuilder.$('a[data-toggle="collapse"][data-target="#collapseOne"]');
            self.saveQueryButton = self.queryBuilder.$('button[ng-click="vm.openSaveQueryModal();"]');
            self.deleteQueryButton = self.queryBuilder.$('button[ng-click="vm.openDeleteQueryModal();"]');
            self.selectQueryDropdown = self.queryBuilder.$('select[ng-model="vm.selectQueryId"]');
            self.defaultQueryCheckbox = self.queryBuilder.$('input#defaultQueryInQueryBuilder');
            self.activeQueryCheckbox = self.queryBuilder.$('input[ng-model="vm.isStatusActive"]');
            self.newQueryButton = self.queryBuilder.$('button[ng-click="vm.addCondition()"]');
            //Will need to dynamically generate and list the query condition dropdowns, criteria fields, and criteria delete buttons since you can keep adding new rows.
            self.clearFiltersButton = self.queryBuilder.$('button[ng-click="vm.clearFilters()"]');
            self.applyButton = self.queryBuilder.$('button[ng-click="vm.applyQuery()"]');

    //General Tab
    self.general = self.sm.$('div#SMIdentificationParentId');
    self.supplierField = self.general.$('input#supplier');
    self.parentSupplierIdField = self.general.$('input#parentSupplierId');
    self.poYearToDateField = self.general.$('input#poYearToDate');
    self.supplierNameField = self.general.$('input#supplierName');
    self.subtierTypeDropdown = self.general.$('select#subtierType');
    self.paymentYearToDateField = self.general.$('input#payementYearToDate');
    self.srCategoryDropdown = self.general.$('select#srCategory');
    self.appliesToFracasCheckbox = self.general.$('input#appliesToFracas');
    self.previousYearPoTotalField = self.general.$('input#previousYearPOTotal');
    self.supplierTypeDropdown = self.general.$('select#supplierType');
    self.supplierLimitedCheckbox = self.general.$('input#supplierLimitedToToolManufacturing');
    self.lastReceiptField = self.general.$('input#lastReceipt');
    self.dateSupplierLastLoggedInField = self.general.$('input#dateLastLogin');
    self.commentsField = self.general.$('textarea#comments');

    //Address Tab
    self.address = self.sm.$('div#SMAddressParentId');
    self.siteCodeField = self.address.$('input#siteCode');
    self.hostSiteIdField = self.address.$('input#hostSiteId');
    self.address1Field = self.address.$('input#add1');
    self.address2Field = self.address.$('input#add2');
    self.address3Field = self.address.$('input#add3');
    self.address4Field = self.address.$('input#add4');
    self.address5Field = self.address.$('input#add5');
    self.address6Field = self.address.$('input#add6');
    self.websiteAddressField = self.address.$('input#www');
    self.useForReportsCheckbox = self.address.$('input#useForReports');
    self.primaryInternalContactField = self.address.$('input#internalContact');
    self.phoneNumberField = self.address.$('input#phone');
    self.faxNumberField = self.address.$('input#fax');
    self.purchasingContactField = self.address.$('input#contact1');
    self.purchasingContactPhoneField = self.address.$('input#contact1Phone');
    self.purchasingContactEmailField = self.address.$('input#contact1Email');
    self.qualityContactField = self.address.$('input#qualityContact');
    self.qualityContactPhoneField = self.address.$('input#contact2Phone');
    self.qualityContactEmailField = self.address.$('input#contact2Email');
    self.secondaryInternalContactField = self.address.$('input#internalContact2');
    self.ldDoDaacField = self.address.$('input#entidLdDoDaac');
    self.unDunsField = self.address.$('input#entidUnDuns');
    self.dCageCodeField = self.address.$('input#entidDCageCode');
    self.cityField = self.address.$('input#city');
    self.stateField = self.address.$('input#state');
    self.countyField = self.address.$('input#county');
    self.postalCodeField = self.address.$('input#zip');
    self.provinceField = self.address.$('input#province');


    //Rating History Tab
    //Survey Results Tab
    //Qualitative Analysis Tab
    //Supplier Recovery Tab
    //Process Capability Tab
    //Current Rating Tab
    //Status Update Tab
    //Report Setup Tab
    //Part Status Tab
    //Commodity Status Tab
    //Part Certification Tab
    //Associated Documents Tab
    //Associated Sub-tiers Tab


    self.goTo = function() {
        browser.get(browser.params.baseUrl + browser.params.appUrl + self.url);
    };

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierMaster();