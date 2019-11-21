package pages.SupplierManagementModule;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class SM_CodeMaintenance extends ApplicationKeywords {

    BaseClass obj;

    //Start: Field label names
    public static final String capabilityCodelabel = "Capability Code";
    public static final String descriptionlabel = "Description";
    public static final String qualitativeCodelabel = "Qualitative Code";
    public static final String supplierTypelabel = "Supplier Type";
    public static final String supplierStatuslabel = "Supplier Status";
    public static final String surveyApprovalClasslabel = "Survey Approval Class";
    //End: Field label names


    //Start: Button names
    public static final String okButton = "Ok";
    public static final String clearButton = "Clear";
    public static final String deleteButton = "Delete";
    public static final String reactivateButton = "Reactivate";
    public static final String addNewButton = "New";
    public static final String saveButton = "Save";
    public static final String yesButton = "Yes";
    //End: Button names

    //Start: Tab names
    public static final String queryTab = "Query";
    public static final String listTab = "List";
    public static final String capabilityCodeTab =  "Capability Code";
    public static final String qualitativeCodeTab =  "Qualitative Code";
    public static final String supplierTypeTab = "Supplier Type";
    public static final String supplierStatusTab = "Supplier Status";
    public static final String surveyApprovalClassTab = "Survey Approval Class";
    //End: Tab names

    //Start: Grid column headers
    public static final String capabilityCodeColumn = "Capability Code";
    public static final String descriptionColumn = "Description";
    public static final String qualitativeCodeColumn = "Qualitative Code";
    public static final String supplierTypeColumn = "Supplier Type";
    public static final String supplierStatusColumn = "Status";
    public static final String mrpStatusColumn = "MRP Status";
    public static final String surveyApprovalClassColumn = "Survey Approval Class";
    //End: Grid column headers

    //Start: Drop-down names
    public static final String mrpStatusDropdown = "MRP Status";
    //End: Drop-down names

    //Start: drop-down options
    public static final String smdropDownItemA = "A";
    //End: drop-down options

    //Start: Checkbox names
    public static final String activeCheckbox = "Active";
    //End: Checkbox names

    //Start: Confirmation messages
    public static final String deleteConfirmationMessage = "Are you sure you wish to delete the selected record?";
    //End: Confirmation messages

    //Start: divIDs
    public static final String divIdpageContent = "pageContent";
    public static final String divIdPrintViewContainer = "print-view-container";
    //End: divIDs

    public SM_CodeMaintenance(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }
}
