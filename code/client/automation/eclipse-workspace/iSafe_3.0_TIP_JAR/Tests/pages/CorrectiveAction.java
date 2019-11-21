package pages;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;

public class CorrectiveAction extends ApplicationKeywords {

    //Start: Field label name
    public static final String categoryCodeInputFieldName = "Category Code";
    public static final String caCategoryCodeInputFieldName = "CA Category Code";
    public static final String descriptionInputFieldName = "Description";
    public static final String humanFactorCategoryInputFieldName = "Human Factor Category";
    public static final String riskAssessmentLevelInputFieldName = "Risk Assessment Level";
    //End: Field label name

    //Start: Column name
    public static final String caCategoryCodeColumnName = "CA Category Code";
    public static final String humanFactorCategoryColumnName = "Human Factor Category";
    public static final String descriptionColumnName = "Description";
    public static final String riskAssessmentLevelColumnName = "Risk Assessment Level";
    //End: Column name

    //Start: Tab name
    public static final String caCategoryTabName = "CA Category";
    public static final String queryTabName = "Query";
    public static final String listTabName = "List";
    public static final String humanFactorCategoryTabName = "Human Factor Category";
    public static final String riskAssessmentLevelTabName = "Risk Assessment Level";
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
    //End: Pop up text

    //Start: Corrective Action page locators
    public static final String pageContentDivId = "pageContent";
    public static final String reportingDivId = "reporting";
    public static final String printViewContainerDivId = "print-view-container";

    //Start: CA Category page locators
    public static final String arrovalGroupID = "approvalGroupListGridContainer";
    //End: CA Category page locators

    //End: Corrective Action page locators

    BaseClass obj;
    public CorrectiveAction(BaseClass obj){
        super(obj);
    }
}
