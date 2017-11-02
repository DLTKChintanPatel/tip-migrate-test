package config;

public class Constants {
	
	//System Variables
	public static final String URL = "http://localhost:8080/TipQAWeb/sqm/";
	public static final String Path_TestData = "C:\\Autotest\\Autotest-Web\\TIPQA SQM Automation\\src\\dataEngine\\SourceInspectionDataEngine.xlsx";
        public static final String Path_TestData_AM = "";
        public static final String Path_TestData_CA = "";
        public static final String Path_TestData_NC = "";
        public static final String Path_TestData_PMR = "";
        public static final String Path_TestData_SI = "";
	public static final String Path_OR = "C:\\Autotest\\Autotest-Web\\TIPQA SQM Automation\\src\\config\\OR.txt";
	//public static final String File_TestData = "DataEngine.xlsx";
	public static final String KEYWORD_FAIL = "FAIL";
	public static final String KEYWORD_PASS = "PASS";
	
	//Data Sheet Column Numbers
	public static final int Col_TestCaseID = 0;	
	public static final int Col_TestScenarioID =1 ;
	public static final int Col_PageObject =4 ;
	public static final int Col_ActionKeyword =5 ;
	public static final int Col_RunMode =2 ;
	public static final int Col_Result =3 ;
	public static final int Col_DataSet =6 ;
	public static final int Col_TestStepResult =7 ;
		
	// Data Engine Excel sheets
	public static final String Sheet_TestSteps = "Test Steps";
	public static final String Sheet_TestCases = "Test Cases";
	
	// Test Data
	public static final String UserName = "testuser_3";
	public static final String Password = "Test@123";


	

}
