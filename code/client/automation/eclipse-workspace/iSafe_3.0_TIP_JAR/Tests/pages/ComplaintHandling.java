package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class ComplaintHandling extends ApplicationKeywords {

    //Start: Field label name
    public static final String costWorkTypeInputFieldName = "Cost / Work Type";
    public static final String descriptionInputFieldName = "Description";
    public static final String customerTypeInputFieldName = "Customer Type";
    public static final String environmentInputFieldName = "Environment";
    public static final String eventLocationInputFieldName = "Event Location";
    public static final String manufacturerSiteInputFieldName = "Manufacturer Site";
    public static final String sourceCodeInputFieldName = "Source Code";
    //End: Field label name

    //Start: Column name
    public static final String costWorkTypeColumnName = "Cost / Work Type";
    public static final String descriptionColumnName = "Description";
    public static final String customerTypeColumnName = "Customer Type";
    public static final String environmentColumnName = "Environment";
    public static final String eventLocationColumnName = "Event Location";
    public static final String manufacturerSiteColumnName = "Manufacturer Site";
    public static final String sourceCodeColumnName = "Source Code";
    //End: Column name

    //Start: Tab name
    public static final String queryTabName = "Query";
    public static final String listTabName = "List";
    public static final String formViewTabName = "Form View";
    public static final String environmentTabName = "Environment";
    public static final String eventLocationTabName = "Event Location";
    public static final String manufacturerSiteTabName = "Manufacturer Site";
    //End: Tab name

    //Start: Button name
    public static final String newButtonName = "New";
    public static final String okButtonName = "Ok";
    public static final String clearButtonName = "Clear";
    public static final String saveButtonName = "Save";
    public static final String deleteButtonName = "Delete";
    public static final String yesButtonName = "Yes";
    public static final String reactivateButtonName = "Reactivate";
    //End: Button name

    //Start: Check box name
    public static final String activeCheckboxName = "Active";
    //End: Check box name

    //Start: Pop up text
    public static final String deleteRecordPopUpText = "Delete Record?";
    public static final String deleteRecordConfirmationPopUpText = "Are you sure you wish to delete the selected record?";
    public static final String deleteConfirmationPopUpText = "Do you want to Delete the Record?";
    //End: Pop up text

    //Start: Complaint Handling page locators
    public static final String pageContentDivId = "pageContent";
    public static final String reportingDivId = "reporting";
    public static final String printViewContainerDivId = "print-view-container";

    //Start: Cost Work Type page locators
    public static final String costWorkTypeGridContainerDivID = "costWorkTypeGridContainer";
    //End: Cost Work Type page locators

    //Start: Customer Type page locators
    public static final String customerTypeGridContainerDivID = "customerTypeGridContainer";
    //End: Customer Type page locators

    //Start: Environment page locators
    public static final String environmentListGridContainerDivID = "environmentCodeMaintenanceListGridContainer";
    //End: Environment page locators

    //Start: Event Location page locators
    public static final String eventLocationListGridContainerDivID = "eventLocationCodeMaintenanceListGridContainer";
    //End: Event Location page locators

    //Start: Manufacturer Site page locators
    public static final String manufacturerSiteListGridContainerDivID = "manufacturerSiteCodeMaintenanceListGridContainer";
    //End: Manufacturer Site page locators

    //Start: Source Code page locators
    public static final String sourceCodeGridContainerDivID = "sourceCodeGridContainer";
    //End: Source Code page locators

    //End: Complaint Handling page locators

    BaseClass obj;
    public ComplaintHandling(BaseClass obj){
        super(obj);
    }
}
