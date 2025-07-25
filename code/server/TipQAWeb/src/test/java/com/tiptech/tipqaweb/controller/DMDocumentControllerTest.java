package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentManagementRequestDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.DmWhereUsedRequestDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.DMDocumentService;
import com.tiptech.tipqaweb.test.BaseControllerTest;
import jakarta.servlet.http.HttpSession;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.HashMap;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.mockStatic;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@DisplayName("DMDocumentController DM Where Used Tests")
@ExtendWith(MockitoExtension.class)
class DMDocumentControllerTest extends BaseControllerTest {

    @Mock
    private DMDocumentService dmDocumentService;

    @Mock
    private HttpSession httpSession;

    @InjectMocks
    private DMDocumentController dmDocumentController;

    private Map<String, MenuItemDTO> mockMenuAccessMap;
    private DmDocumentManagementRequestDTO testGetRequest;
    private DmWhereUsedRequestDTO testUpdateRequest;
    private DmWhereUsedResponseDTO testResponse;
    private ResultDTO testBaseResponse;

    @BeforeEach
    void setUp() {
        mockMenuAccessMap = new HashMap<>();
        MenuItemDTO menuItem = new MenuItemDTO();
        menuItem.setAccessType("VIEW_ONLY_ACCESS");
        mockMenuAccessMap.put("DMtsWhereUsed659", menuItem);

        testGetRequest = new DmDocumentManagementRequestDTO();
        testGetRequest.setBusinessUnit("TEST_BU");
        testGetRequest.setDmsn(12345L);

        testUpdateRequest = new DmWhereUsedRequestDTO();
        testUpdateRequest.setBusinessUnit("TEST_BU");

        testResponse = new DmWhereUsedResponseDTO();
        testResponse.setMessage("Success");
        testResponse.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);

        testBaseResponse = new ResultDTO();
        testBaseResponse.setMessage("Update successful");
        testBaseResponse.setSuccess(true);
    }

    @Nested
    @DisplayName("getDmWhereUsedList Tests")
    class GetDmWhereUsedListTests {

        @Test
        @DisplayName("should return where used list when user has authorized access and request is valid")
        void shouldReturnWhereUsedListWhenUserHasAuthorizedAccessAndRequestIsValid() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);
            when(dmDocumentService.getDmWhereUsedList(testGetRequest)).thenReturn(testResponse);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                )).thenReturn(true);

                // Act
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(testGetRequest);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isEqualTo("Success");
                assertThat(result.getMessageType()).isEqualTo(EnumTypes.MESSAGE_TYPE.INFO);
                
                // Verify that the request sent to service has correct DMSN and BU
                assertThat(testGetRequest.getDmsn()).isEqualTo(12345L);
                assertThat(testGetRequest.getBusinessUnit()).isEqualTo("TEST_BU");

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService).getDmWhereUsedList(testGetRequest);
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                ));
            }
        }

        @Test
        @DisplayName("should throw IllegalStateException when user has unauthorized access")
        void shouldThrowIllegalStateExceptionWhenUserHasUnauthorizedAccess() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                )).thenReturn(false);

                // Act & Assert
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(testGetRequest);

                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isEqualTo("Unauthorized Access");

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService, never()).getDmWhereUsedList(any());
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                ));
            }
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                )).thenReturn(true);

                // Act
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(null);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isNull();

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService, never()).getDmWhereUsedList(any());
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                ));
            }
        }

        @Test
        @DisplayName("should handle service exception and return error response")
        void shouldHandleServiceExceptionAndReturnErrorResponse() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);
            RuntimeException serviceException = new RuntimeException("Service error occurred");
            when(dmDocumentService.getDmWhereUsedList(testGetRequest)).thenThrow(serviceException);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                )).thenReturn(true);

                // Act
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(testGetRequest);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isEqualTo("Service error occurred");

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService).getDmWhereUsedList(testGetRequest);
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                ));
            }
        }

        @Test
        @DisplayName("should handle StringHelper authorization check exception")
        void shouldHandleStringHelperAuthorizationCheckException() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(mockMenuAccessMap);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                )).thenThrow(new RuntimeException("Authorization check failed"));

                // Act
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(testGetRequest);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isEqualTo("Authorization check failed");

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService, never()).getDmWhereUsedList(any());
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        eq(mockMenuAccessMap)
                ));
            }
        }

        @Test
        @DisplayName("should handle null menu access map")
        void shouldHandleNullMenuAccessMap() {
            // Arrange
            when(httpSession.getAttribute("menuAccessMap")).thenReturn(null);

            try (MockedStatic<StringHelper> stringHelperMock = mockStatic(StringHelper.class)) {
                stringHelperMock.when(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        isNull()
                )).thenReturn(false);

                // Act
                DmWhereUsedResponseDTO result = dmDocumentController.getDmWhereUsedList(testGetRequest);

                // Assert
                assertThat(result).isNotNull();
                assertThat(result.getMessage()).isEqualTo("Unauthorized Access");

                verify(httpSession).getAttribute("menuAccessMap");
                verify(dmDocumentService, never()).getDmWhereUsedList(any());
                stringHelperMock.verify(() -> StringHelper.doesUserHaveAccessList(
                        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS),
                        eq(new String[]{"DMtsWhereUsed659"}),
                        isNull()
                ));
            }
        }
    }

    @Nested
    @DisplayName("updateDmWhereUsedList Tests")
    class UpdateDmWhereUsedListTests {

        @Test
        @DisplayName("should return success response when request is valid and service update succeeds")
        void shouldReturnSuccessResponseWhenRequestIsValidAndServiceUpdateSucceeds() throws Exception {
            // Arrange
            when(dmDocumentService.updateDmWhereUsedList(testUpdateRequest)).thenReturn(testBaseResponse);

            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(testUpdateRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("Update successful");
            assertThat(result).isInstanceOf(ResultDTO.class);
            assertThat(((ResultDTO)result).isSuccess()).isTrue();

            verify(dmDocumentService).updateDmWhereUsedList(testUpdateRequest);
        }

        @Test
        @DisplayName("should handle null request gracefully")
        void shouldHandleNullRequestGracefully() throws Exception {
            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(null);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isNull();

            verify(dmDocumentService, never()).updateDmWhereUsedList(any());
        }

        @Test
        @DisplayName("should handle service exception and return error response")
        void shouldHandleServiceExceptionAndReturnErrorResponse() throws Exception {
            // Arrange
            RuntimeException serviceException = new RuntimeException("Update service error");
            when(dmDocumentService.updateDmWhereUsedList(testUpdateRequest)).thenThrow(serviceException);

            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(testUpdateRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("Update service error");
            assertThat(result).isInstanceOf(DmWhereUsedResponseDTO.class);

            verify(dmDocumentService).updateDmWhereUsedList(testUpdateRequest);
        }

        @Test
        @DisplayName("should handle service returning null response")
        void shouldHandleServiceReturningNullResponse() throws Exception {
            // Arrange
            when(dmDocumentService.updateDmWhereUsedList(testUpdateRequest)).thenReturn(null);

            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(testUpdateRequest);

            // Assert
            assertThat(result).isNull();

            verify(dmDocumentService).updateDmWhereUsedList(testUpdateRequest);
        }

        @Test
        @DisplayName("should handle database connection exception")
        void shouldHandleDatabaseConnectionException() throws Exception {
            // Arrange
            RuntimeException dbException = new RuntimeException("Database connection failed");
            when(dmDocumentService.updateDmWhereUsedList(testUpdateRequest)).thenThrow(dbException);

            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(testUpdateRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("Database connection failed");
            assertThat(result).isInstanceOf(DmWhereUsedResponseDTO.class);

            verify(dmDocumentService).updateDmWhereUsedList(testUpdateRequest);
        }

        @Test
        @DisplayName("should call service method with exact request object")
        void shouldCallServiceMethodWithExactRequestObject() throws Exception {
            // Arrange
            DmWhereUsedRequestDTO specificRequest = new DmWhereUsedRequestDTO();
            specificRequest.setBusinessUnit("SPECIFIC_BU");
            ResultDTO specificResponse = new ResultDTO();
            specificResponse.setMessage("Specific update");

            when(dmDocumentService.updateDmWhereUsedList(specificRequest)).thenReturn(specificResponse);

            // Act
            BaseDTO result = dmDocumentController.updateDmWhereUsedList(specificRequest);

            // Assert
            assertThat(result).isNotNull();
            assertThat(result.getMessage()).isEqualTo("Specific update");

            verify(dmDocumentService).updateDmWhereUsedList(specificRequest);
            verify(dmDocumentService, never()).updateDmWhereUsedList(testUpdateRequest);
        }
    }
}