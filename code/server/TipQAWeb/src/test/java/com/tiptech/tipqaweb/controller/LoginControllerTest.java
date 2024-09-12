// LINT_TAG 8263133BF1B8AED04D5701B8C270C0C1DC29762945C7EE8DA58CEC9A6BE7DC03
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SQMDashboardPrefsDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqaservices.dto.ChangeBURequestDTO;
import com.tiptech.tipqaservices.dto.ChangeBUResponseDTO;
import com.tiptech.tipqaservices.dto.SQMDashboardPrefsRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordRequestDTO;
import com.tiptech.tipqaservices.dto.UserChangePasswordResponseDTO;
import com.tiptech.tipqaservices.dto.UserLoginRequestDTO;
import com.tiptech.tipqaservices.dto.UserLoginResponseDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsRequestDTO;
import com.tiptech.tipqaservices.dto.UserModuleSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.ValidateUserSkillsResponseDTO;
import com.tiptech.tipqaservices.dto.getBUObjectRequestDTO;
import com.tiptech.tipqaservices.dto.getLanguageRequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBURequestDTO;
import com.tiptech.tipqaservices.dto.setDefaultBUResponseDTO;
import java.util.List;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import org.junit.Ignore;
import org.junit.Assert;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
@Ignore
public class LoginControllerTest {

    // <editor-fold defaultstate="collapsed" desc="My variables">
    private String resultValue;
    private final String expValue = "request expects a value for the following";

    private final String testIframeLogin = "testIframeLogin";
    private final String testAuthorization = "testAuthorization";
    private final String testSfsGetUser = "testSfsGetUser";
    private final String testSfsLogin = "testSfsLogin";
    private final String testSqmLogin = "testSqmLogin";
    private final String testSqmGetUser = "testSqmGetUser";
    private final String testSfsCallback = "testSfsCallback";
    private final String testSqmCallback = "testSqmCallback";
    private final String testIframegetLangProps = "testIframegetLangProps";
    private final String testIframeLogout = "testIframeLogout";
    private final String testChangePassword = "testChangePassword";
    private final String testChangeBU = "testChangeBU";
    private final String testSetDefaultBU = "testSetDefaultBU";
    private final String testGetSkillsForModule = "testGetSkillsForModule";
    private final String testGetBUObj = "testGetBUObj";
    private final String testGetSQMDashboardPreferences = "testGetSQMDashboardPreferences";
    private final String testUpdateSQMDashboardPreferences = "testUpdateSQMDashboardPreferences";
    private final String testIfUserHasValidSkillLevelForOperation = "testIfUserHasValidSkillLevelForOperation";

    private final String nullRequest = "_NullRequest";
    private final String emptyRequest = "_EmptyRequest";

    private final String testPassed = " Test Passed!";
    private final String testFailed = " Test Failed! Message: ";
    // </editor-fold>

    public LoginControllerTest() {
    }

    @BeforeClass
    public static void setUpClass() {
    }

    @AfterClass
    public static void tearDownClass() {
    }

    /**
     * Test of iframeLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testIframeLogin() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.iframeLogin(userLoginRequestDTO, request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testIframeLogin + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframeLogin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of iframeLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testIframeLogin_EmptyRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.iframeLogin(userLoginRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testIframeLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframeLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of authorization method, of class LoginController.
     */
    @Ignore
    @Test
    public void testAuthorization() throws Exception {
        try {
            //Arrange
            String client = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            Object expResult = null;

            //Act
            Object result = instance.authorization(client, request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testAuthorization + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testAuthorization + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of authorization method, of class LoginController.
     */
    @Ignore
    @Test
    public void testAuthorization_EmptyRequest() throws Exception {
        try {
            //Arrange
            String client = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            instance.authorization(client, request);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testAuthorization + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testAuthorization + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsGetUser() {
        try {
            //Arrange
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sfsGetUser(request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSfsGetUser + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsGetUser + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsGetUser_EmptyRequest() {
        try {
            //Arrange
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            instance.sfsGetUser(request);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsGetUser + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsLogin() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sfsLogin(userLoginRequestDTO, request, response);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSfsLogin + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsLogin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsLogin_EmptyRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.sfsLogin(userLoginRequestDTO, request, response);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmLogin() throws Exception, Throwable {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sqmLogin(userLoginRequestDTO, request, response);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSqmLogin + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmLogin + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmLogin_EmptyRequest() throws Exception, Throwable {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.sqmLogin(userLoginRequestDTO, request, response);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmGetUser() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sqmGetUser(userLoginRequestDTO, request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSqmGetUser + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmGetUser + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmGetUser_EmptyRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.sqmGetUser(userLoginRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmGetUser + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsCallback() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            String expResult = "";

            //Act
            String result = instance.sfsCallback(username, businessUnit, request, response);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSfsCallback + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsCallback + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsCallback_EmptyRequest() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            instance.sfsCallback(username, businessUnit, request, response);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSfsCallback + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmCallback() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            String moduleId = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            String expResult = "";

            //Act
            String result = instance.sqmCallback(username, businessUnit, moduleId, request, response);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSqmCallback + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmCallback + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmCallback_EmptyRequest() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            String moduleId = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            MockHttpServletResponse response = new MockHttpServletResponse();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            instance.sqmCallback(username, businessUnit, moduleId, request, response);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSqmCallback + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of iframegetLangProps method, of class LoginController.
     */
    @Ignore
    @Test
    public void testIframegetLangProps() throws Exception {
        try {
            //Arrange
            getLanguageRequestDTO languageDTO = null;
            LoginController instance = new LoginController();
            Object expResult = null;

            //Act
            Object result = instance.iframegetLangProps(languageDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testIframegetLangProps + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframegetLangProps + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of iframegetLangProps method, of class LoginController.
     */
    @Ignore
    @Test
    public void testIframegetLangProps_EmptyRequest() throws Exception {
        try {
            //Arrange
            getLanguageRequestDTO languageDTO = new getLanguageRequestDTO();
            LoginController instance = new LoginController();

            //Act
            instance.iframegetLangProps(languageDTO);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testIframegetLangProps + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframegetLangProps + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of iframeLogout method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testIframeLogout() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.iframeLogout(userLoginRequestDTO, request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testIframeLogout + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframeLogout + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of iframeLogout method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testIframeLogout_EmptyRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.iframeLogout(userLoginRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testIframeLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIframeLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of changePassword method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangePassword() {
        try {
            //Arrange
            UserChangePasswordRequestDTO userChangePasswordRequestDTO = null;
            LoginController instance = new LoginController();
            UserChangePasswordResponseDTO expResult = null;

            //Act
            UserChangePasswordResponseDTO result = instance.changePassword(userChangePasswordRequestDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testChangePassword + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testChangePassword + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of changePassword method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangePassword_EmptyRequest() {
        try {
            //Arrange
            UserChangePasswordRequestDTO userChangePasswordRequestDTO = new UserChangePasswordRequestDTO();
            LoginController instance = new LoginController();

            //Act
            UserChangePasswordResponseDTO result = instance.changePassword(userChangePasswordRequestDTO);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testChangePassword + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testChangePassword + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of changeBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangeBU() {
        try {
            //Arrange
            ChangeBURequestDTO changeBURequestDTO = null;
            LoginController instance = new LoginController();
            ChangeBUResponseDTO expResult = null;

            //Act
            ChangeBUResponseDTO result = instance.changeBU(changeBURequestDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testChangeBU + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testChangeBU + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of changeBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangeBU_EmptyRequest() {
        try {
            //Arrange
            ChangeBURequestDTO changeBURequestDTO = new ChangeBURequestDTO();
            LoginController instance = new LoginController();

            //Act
            ChangeBUResponseDTO result = instance.changeBU(changeBURequestDTO);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testChangeBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testChangeBU + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setDefaultBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testSetDefaultBU() {
        try {
            //Arrange
            setDefaultBURequestDTO defaultBURequestDTO = null;
            LoginController instance = new LoginController();
            setDefaultBUResponseDTO expResult = null;

            //Act
            setDefaultBUResponseDTO result = instance.setDefaultBU(defaultBURequestDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testSetDefaultBU + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSetDefaultBU + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of setDefaultBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testSetDefaultBU_EmptyRequest() {
        try {
            //Arrange
            setDefaultBURequestDTO defaultBURequestDTO = new setDefaultBURequestDTO();
            LoginController instance = new LoginController();

            //Act
            setDefaultBUResponseDTO result = instance.setDefaultBU(defaultBURequestDTO);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testSetDefaultBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testSetDefaultBU + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSkillsForModule method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testGetSkillsForModule() {
        try {
            //Arrange
            UserModuleSkillsRequestDTO req = null;
            LoginController instance = new LoginController();
            UserModuleSkillsResponseDTO expResult = null;

            //Act
            UserModuleSkillsResponseDTO result = instance.getSkillsForModule(req);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testGetSkillsForModule + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetSkillsForModule + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSkillsForModule method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testGetSkillsForModule_EmptyRequest() {
        try {
            //Arrange
            UserModuleSkillsRequestDTO req = new UserModuleSkillsRequestDTO();
            LoginController instance = new LoginController();

            //Act
            UserModuleSkillsResponseDTO result = instance.getSkillsForModule(req);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSkillsForModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetSkillsForModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getBUObj method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testGetBUObj() {
        try {
            //Arrange
            getBUObjectRequestDTO getBUObjectRequest = null;
            LoginController instance = new LoginController();
            BusinessUnitDTO expResult = null;

            //Act
            BusinessUnitDTO result = instance.getBUObj(getBUObjectRequest);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testGetBUObj + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetBUObj + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getBUObj method, of class LoginController.
     */
    @Ignore
    @Test
    public void testGetBUObj_EmptyRequest() {
        try {
            //Arrange
            getBUObjectRequestDTO getBUObjectRequest = new getBUObjectRequestDTO();
            LoginController instance = new LoginController();

            //Act
            instance.getBUObj(getBUObjectRequest);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testGetBUObj + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetBUObj + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testGetSQMDashboardPreferences() {
        try {
            //Arrange
            SQMDashboardPrefsRequestDTO reqDTO = null;
            LoginController instance = new LoginController();
            List<SQMDashboardPrefsDTO> expResult = null;

            //Act
            List<SQMDashboardPrefsDTO> result = instance.getSQMDashboardPreferences(reqDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testGetSQMDashboardPreferences + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetSQMDashboardPreferences + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of getSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testGetSQMDashboardPreferences_EmptyRequest() {
        try {
            //Arrange
            SQMDashboardPrefsRequestDTO reqDTO = new SQMDashboardPrefsRequestDTO();
            LoginController instance = new LoginController();

            //Act
            instance.getSQMDashboardPreferences(reqDTO);
            //resultValue = result.getMessage();

            //Assert
            //Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testGetSQMDashboardPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testUpdateSQMDashboardPreferences() {
        try {
            //Arrange
            SQMDashboardPrefsDTO reqDTO = null;
            LoginController instance = new LoginController();
            UserSavedQueryResponseDTO expResult = null;

            //Act
            UserSavedQueryResponseDTO result = instance.updateSQMDashboardPreferences(reqDTO);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testUpdateSQMDashboardPreferences + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testUpdateSQMDashboardPreferences + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testUpdateSQMDashboardPreferences_EmptyRequest() {
        try {
            //Arrange
            SQMDashboardPrefsDTO reqDTO = new SQMDashboardPrefsDTO();
            LoginController instance = new LoginController();

            //Act
            UserSavedQueryResponseDTO result = instance.updateSQMDashboardPreferences(reqDTO);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testUpdateSQMDashboardPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ifUserHasValidSkillLevelForOperation method, of class
     * LoginController.
     */
    //@Ignore
    @Test
    public void testIfUserHasValidSkillLevelForOperation() {
        try {
            //Arrange
            TestInspectListRequestDTO request = null;
            LoginController instance = new LoginController();
            ValidateUserSkillsResponseDTO expResult = null;

            //Act
            ValidateUserSkillsResponseDTO result = instance.ifUserHasValidSkillLevelForOperation(request);

            //Assert
            Assert.assertEquals(expResult, result);
            System.out.println(testIfUserHasValidSkillLevelForOperation + nullRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIfUserHasValidSkillLevelForOperation + nullRequest + testFailed + e);
        }
    }

    /**
     * Test of ifUserHasValidSkillLevelForOperation method, of class
     * LoginController.
     */
    //@Ignore
    @Test
    public void testIfUserHasValidSkillLevelForOperation_EmptyRequest() {
        try {
            //Arrange
            TestInspectListRequestDTO request = new TestInspectListRequestDTO();
            LoginController instance = new LoginController();

            //Act
            ValidateUserSkillsResponseDTO result = instance.ifUserHasValidSkillLevelForOperation(request);
            resultValue = result.getMessage();

            //Assert
            Assert.assertTrue(resultValue.contains(expValue));
            System.out.println(testIfUserHasValidSkillLevelForOperation + emptyRequest + testPassed);
        } catch (AssertionError e) {
            Assert.fail(testIfUserHasValidSkillLevelForOperation + emptyRequest + testFailed + e);
        }
    }

}
