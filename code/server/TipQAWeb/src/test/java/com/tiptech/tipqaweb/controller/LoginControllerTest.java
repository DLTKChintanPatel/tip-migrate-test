package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SQMDashboardPrefsDTO;
import com.tiptech.tipqadatamodel.dto.UserSavedQueryResponseDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitDTO;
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
import javax.servlet.http.HttpServletRequest;
import org.junit.AfterClass;
import org.junit.BeforeClass;
import org.junit.Test;
import static org.junit.Assert.*;
import org.junit.Ignore;
import org.springframework.mock.web.MockHttpServletRequest;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
//@Ignore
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
    public void testIframeLogin_NullRequest() {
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
            assertEquals(expResult, result);
            System.out.println(testIframeLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframeLogin + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIframeLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframeLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of authorization method, of class LoginController.
     */
    @Ignore
    @Test
    public void testAuthorization_NullRequest() throws Exception {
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
            assertEquals(expResult, result);
            System.out.println(testAuthorization + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuthorization + emptyRequest + testFailed + e);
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
            Object result = instance.authorization(client, request);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testAuthorization + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testAuthorization + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsGetUser_NullRequest() {
        try {
            //Arrange
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sfsGetUser(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSfsGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsGetUser + emptyRequest + testFailed + e);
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
            UserLoginResponseDTO result = instance.sfsGetUser(request);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsGetUser + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsLogin_NullRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sfsLogin(userLoginRequestDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSfsLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsLogin + emptyRequest + testFailed + e);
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
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.sfsLogin(userLoginRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmLogin_NullRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = null;
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            UserLoginResponseDTO expResult = null;

            //Act
            UserLoginResponseDTO result = instance.sqmLogin(userLoginRequestDTO, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSqmLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmLogin method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmLogin_EmptyRequest() {
        try {
            //Arrange
            UserLoginRequestDTO userLoginRequestDTO = new UserLoginRequestDTO();
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            UserLoginResponseDTO result = instance.sqmLogin(userLoginRequestDTO, request);
            resultValue = result.getMessage();

            //Assert
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmLogin + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmLogin + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmGetUser method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmGetUser_NullRequest() {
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
            assertEquals(expResult, result);
            System.out.println(testSqmGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmGetUser + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmGetUser + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmGetUser + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sfsCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSfsCallback_NullRequest() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            String expResult = "";

            //Act
            String result = instance.sfsCallback(username, businessUnit, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSfsCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsCallback + emptyRequest + testFailed + e);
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
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            String result = instance.sfsCallback(username, businessUnit, request);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testSfsCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSfsCallback + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of sqmCallback method, of class LoginController.
     */
    @Ignore
    @Test
    public void testSqmCallback_NullRequest() {
        try {
            //Arrange
            String username = "";
            String businessUnit = "";
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();
            String expResult = "";

            //Act
            String result = instance.sqmCallback(username, businessUnit, request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSqmCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmCallback + emptyRequest + testFailed + e);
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
            MockHttpServletRequest request = new MockHttpServletRequest();
            request.setRemoteHost("test");
            LoginController instance = new LoginController();

            //Act
            String result = instance.sqmCallback(username, businessUnit, request);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testSqmCallback + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSqmCallback + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of iframegetLangProps method, of class LoginController.
     */
    @Ignore
    @Test
    public void testIframegetLangProps_NullRequest() throws Exception {
        try {
            //Arrange
            getLanguageRequestDTO languageDTO = null;
            LoginController instance = new LoginController();
            Object expResult = null;

            //Act
            Object result = instance.iframegetLangProps(languageDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIframegetLangProps + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframegetLangProps + emptyRequest + testFailed + e);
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
            Object result = instance.iframegetLangProps(languageDTO);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testIframegetLangProps + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframegetLangProps + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of iframeLogout method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testIframeLogout_NullRequest() {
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
            assertEquals(expResult, result);
            System.out.println(testIframeLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframeLogout + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIframeLogout + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIframeLogout + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of changePassword method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangePassword_NullRequest() {
        try {
            //Arrange
            UserChangePasswordRequestDTO userChangePasswordRequestDTO = null;
            LoginController instance = new LoginController();
            UserChangePasswordResponseDTO expResult = null;

            //Act
            UserChangePasswordResponseDTO result = instance.changePassword(userChangePasswordRequestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testChangePassword + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testChangePassword + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testChangePassword + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testChangePassword + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of changeBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testChangeBU_NullRequest() {
        try {
            //Arrange
            ChangeBURequestDTO changeBURequestDTO = null;
            LoginController instance = new LoginController();
            ChangeBUResponseDTO expResult = null;

            //Act
            ChangeBUResponseDTO result = instance.changeBU(changeBURequestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testChangeBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testChangeBU + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testChangeBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testChangeBU + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of setDefaultBU method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testSetDefaultBU_NullRequest() {
        try {
            //Arrange
            setDefaultBURequestDTO defaultBURequestDTO = null;
            LoginController instance = new LoginController();
            setDefaultBUResponseDTO expResult = null;

            //Act
            setDefaultBUResponseDTO result = instance.setDefaultBU(defaultBURequestDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testSetDefaultBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetDefaultBU + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testSetDefaultBU + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testSetDefaultBU + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSkillsForModule method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testGetSkillsForModule_NullRequest() {
        try {
            //Arrange
            UserModuleSkillsRequestDTO req = null;
            LoginController instance = new LoginController();
            UserModuleSkillsResponseDTO expResult = null;

            //Act
            UserModuleSkillsResponseDTO result = instance.getSkillsForModule(req);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSkillsForModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSkillsForModule + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSkillsForModule + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSkillsForModule + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getBUObj method, of class LoginController.
     */
    //@Ignore
    @Test
    public void testGetBUObj_NullRequest() {
        try {
            //Arrange
            getBUObjectRequestDTO getBUObjectRequest = null;
            LoginController instance = new LoginController();
            BusinessUnitDTO expResult = null;

            //Act
            BusinessUnitDTO result = instance.getBUObj(getBUObjectRequest);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetBUObj + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetBUObj + emptyRequest + testFailed + e);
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
            BusinessUnitDTO result = instance.getBUObj(getBUObjectRequest);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetBUObj + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetBUObj + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of getSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testGetSQMDashboardPreferences_NullRequest() {
        try {
            //Arrange
            SQMDashboardPrefsRequestDTO reqDTO = null;
            LoginController instance = new LoginController();
            List<SQMDashboardPrefsDTO> expResult = null;

            //Act
            List<SQMDashboardPrefsDTO> result = instance.getSQMDashboardPreferences(reqDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testGetSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSQMDashboardPreferences + emptyRequest + testFailed + e);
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
            List<SQMDashboardPrefsDTO> result = instance.getSQMDashboardPreferences(reqDTO);
            //resultValue = result.getMessage();

            //Assert
            //assertTrue(resultValue.contains(expValue));
            System.out.println(testGetSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testGetSQMDashboardPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of updateSQMDashboardPreferences method, of class LoginController.
     */
    @Ignore
    @Test
    public void testUpdateSQMDashboardPreferences_NullRequest() {
        try {
            //Arrange
            SQMDashboardPrefsDTO reqDTO = null;
            LoginController instance = new LoginController();
            UserSavedQueryResponseDTO expResult = null;

            //Act
            UserSavedQueryResponseDTO result = instance.updateSQMDashboardPreferences(reqDTO);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testUpdateSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSQMDashboardPreferences + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testUpdateSQMDashboardPreferences + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testUpdateSQMDashboardPreferences + emptyRequest + testFailed + e);
        }
    }

    /**
     * Test of ifUserHasValidSkillLevelForOperation method, of class
     * LoginController.
     */
    //@Ignore
    @Test
    public void testIfUserHasValidSkillLevelForOperation_NullRequest() {
        try {
            //Arrange
            TestInspectListRequestDTO request = null;
            LoginController instance = new LoginController();
            ValidateUserSkillsResponseDTO expResult = null;

            //Act
            ValidateUserSkillsResponseDTO result = instance.ifUserHasValidSkillLevelForOperation(request);

            //Assert
            assertEquals(expResult, result);
            System.out.println(testIfUserHasValidSkillLevelForOperation + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIfUserHasValidSkillLevelForOperation + emptyRequest + testFailed + e);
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
            assertTrue(resultValue.contains(expValue));
            System.out.println(testIfUserHasValidSkillLevelForOperation + emptyRequest + testPassed);
        } catch (AssertionError e) {
            fail(testIfUserHasValidSkillLevelForOperation + emptyRequest + testFailed + e);
        }
    }

}
