// LINT_TAG EED23F57BF58EBD289D81802E84E265187BA1192AA3098EE3732B361ACEF2FC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ChManufacturerSiteDao;
import com.tiptech.tipqadatamodel.dao.ChSourceDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDepartmentsDAO;
import com.tiptech.tipqadatamodel.dao.GLocationCodeDAO;
import com.tiptech.tipqadatamodel.dao.GManufacturerDAO;
import com.tiptech.tipqadatamodel.dao.GPartGroupDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.dao.GtCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GtCommCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyClassDAO;
import com.tiptech.tipqadatamodel.dao.GtFedSupplyCodeDAO;
import com.tiptech.tipqadatamodel.dao.GtLocationDAO;
import com.tiptech.tipqadatamodel.dao.GtPreventMaintenanceDAO;
import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtToolClassDAO;
import com.tiptech.tipqadatamodel.dao.GtToolFamilyDAO;
import com.tiptech.tipqadatamodel.dao.GtTypeDOA;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.NotificationTemplateDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.RiPoLineItemDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.SupplierTypeDAO;
import com.tiptech.tipqadatamodel.dao.TcmInventoryDAO;
import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dao.TmPersonnelDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.WarehouseDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChManufacturerSite;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtCommCode;
import com.tiptech.tipqadatamodel.domain.GtCustTrans;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyClass;
import com.tiptech.tipqadatamodel.domain.GtFedSupplyCode;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtToolClass;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtTransUse;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtVendUse;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmPersonnelClass;
import com.tiptech.tipqadatamodel.domain.TmPersonnelType;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.domain.TmWorkShift;
import com.tiptech.tipqadatamodel.dto.FindFormLocationCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPreventMaintenanceRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormResponseListDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.GtCheckoutPreventValidInfo;
import com.tiptech.tipqaservices.dto.LowerConfigurationDTO;
import com.tiptech.tipqaservices.dto.LowerLevelRowValidationResponseDTO;
import com.tiptech.tipqaservices.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaservices.dto.PersonnelIdRecordResponseDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationLotHeatCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationPickListRequestDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveIpCommonCriteriaRequestDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import org.apache.commons.validator.EmailValidator;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collection;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
@Service(value = "ValidationService")
@Scope("singleton")
@Transactional
public class ValidationService {

    final static Logger logger = LogManager.getLogger(ValidationService.class);

    private static final String WARNING = "WARNING: ";
    private static final String ERROR = "ERROR: ";
    private static final String NOT_FOUND = "The %s, %s, could not be found.";
    private static final String REQUIRED = "The %s field requires a value.";
    //private static final String VALIDATION = "Please enter a valid Tool Number before continuing";
    //private static final String LOOK_UP = "You have not entered a valid Tool Number. Do you wish to continue?";

    private static final String CHK_TOOL_AVAILAIBLE = "Tool %s has been %s by employee %s. Please select a new tool.";
    private static final String CHK_TOOL_AVAILAIBLE_EMP = "Tool %s has been checked in by employee %s.";
    private static final String VALIDATE_PREVENT_USAGE = "Tool %s is currently set to a status which is marked as Prevent Usage. Cannot check out.";
    private static final String VALIDATE_RECALCDUE_DATE = "For the tool number %s based on tool status settings, the system will recalculate calibration due date(s).";
    private static final String VALIDATE_FAILED_CALIBRATION = "The tool number %s have failed calibration inspection. Due to GT type setup, the tool(s) cannot be used for transaction processing at this time";
    private static final String VALIDATE_CALIBRATION = "Calibration on this tool %s is due. %s";
    private static final String VALIDATE_TST_STATION = "Tool number %s is part of a test station. %s";
    private static final String VALIDATE_TOOL_MAINT = "Tool number %s you are attempting to check in a tool, which contains maintenance details requiring data entry for the current interval.";
    private static final String VALIDATE_CALIB_CHECK_IN = "%s is due on this tool number %s %s";
    private static final String VALIDATE_REQUESTING_EMPLOYEE = "The requesting employee is not a valid TIPQA login.";
    private static final String VALIDATE_PASSWORD_REQUIRED = "A password is required for the requesting employee.";
    private static final String VALIDATE_PASSWORD = "The provided password is not correct for the requesting employee.";

    //private static final String TOOL_UNAVAILAIBLE = "Tool %s has been %s already. Please select another Tool.";
    //private static final String VALID_VALUE = "Please enter a valid %s before continuing.";
    //private static final String NO_RI_MATCH = "The %s entered does not match the %s in the Receiving Inspection record for the entered Part Number.";
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ProjectDAO projectDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;

    @Autowired
    private ChSourceDAO chSourceDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private DefectCodesDAO defectCodesDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private GBinLocationCodesDAO gBinLocationCodesDAO;

    @Autowired
    private GManufacturerDAO gManufacturerDAO;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GProcessCodesDAO gProcessCodesDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private LocationDAO locationDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private PartCriticalityDAO partCriticalityDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private RiPoLineItemDAO riPoLineItemDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private SupplierDAO supplierDAO;

    @Autowired
    private ToolDAO toolDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;

    @Autowired
    private WarehouseDAO warehouseDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ChManufacturerSiteDao chManufacturerSiteDao;

    @Autowired
    private TmPersonnelDAO tmPersonnelDAO;

    @Autowired
    private GtStockRoomDAO gtStockRoomDao;

    @Autowired
    private GtLocationDAO gtLocationDao;
    
    @Autowired
    private GtCategoryDAO gtCategoryDao;

    @Autowired
    private GtFedSupplyClassDAO gtFedSupplyClassDao;
    
    @Autowired
    private GtFedSupplyCodeDAO gtFedSupplyCodeDao;
     
    @Autowired
    private GtToolClassDAO gtToolClassDao;
    
    @Autowired
    private GtToolFamilyDAO gtToolFamilyDao;
    
    @Autowired
    private GtCommCodeDAO gtCommCodeDao;
    
    @Autowired
    private GLocationCodeDAO gLocationCodeDAO;
    
    @Autowired TcmInventoryDAO tcmInventoryDAO;
    
    @Autowired
    private GtPreventMaintenanceDAO gtPreventMaintenanceDAO;
    
    @Autowired
    private GageAndToolService gageAndToolService;

    @Autowired
    private DMCategoryDAO dmCategoryDAO;

    @Autowired
    private TmCodeMaintDAO tmCodeMaintDAO;

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    private GDepartmentsDAO gDepartmentsDAO;

    @Autowired
    private SupplierTypeDAO supplierTypeDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private DefectLocationDAO defectLocationDAO;
    
    @Autowired
    private NotificationTemplateDAO notificationTemplateDAO;
    
    @Autowired
    private GtTypeDOA gtTypeDAO;

    @Autowired
    private GVendorDAO gVendorDAO;

    public ValidationType convertNMPtoValidationType(String in) {
        ValidationType validationType;
        switch(in) {
            case "N":
                validationType = ValidationType.Off;
                break;
            case "M":
                validationType = ValidationType.Lookup;
                break;
            case "P":
                validationType = ValidationType.Validation;
                break;
            default:
                validationType = ValidationType.Off;
                break;
        }
        return validationType;
    }

    private String constructFailMessage(ValidationType aValidationType, String aField, String aValue) {
        String result;
        if(aField != null && aValue != null) {
        }

        if(aValidationType.equals(ValidationType.Lookup)) {
            result = WARNING;
        } else {
            result = ERROR;
        }

        switch(aValidationType) {
            case NullAllow:
            case Validation:
                result = "ENTER_VALID_VARIABLE";
                break;
            case Lookup:
                result = "YES_NO_VARIABLE";
                break;
            default:
                result = "";
                break;
        }

        return result;
    }

    private boolean commonValidate(String value, ValidationType aValidationType) {
        if(isNull(aValidationType)) {
            throw new IllegalArgumentException(objToString(aValidationType, ValidationType.class));
        }
        return (aValidationType.equals(ValidationType.Off)) || (aValidationType.equals(ValidationType.Disabled)) || (aValidationType.equals(ValidationType.NullAllow) && (isNull(value) || value.isEmpty()));
    }

    private boolean commonValidateWithLookupFieldBlankAllowed(String value, ValidationType aValidationType) {
        if(isNull(aValidationType)) {
            throw new IllegalArgumentException(objToString(aValidationType, ValidationType.class));
        }
        boolean validationTypeAllowsNullorEmpty = aValidationType.equals(ValidationType.NullAllow) || aValidationType.equals(ValidationType.Lookup);
        return (aValidationType.equals(ValidationType.Off)) || (aValidationType.equals(ValidationType.Disabled))
                || (validationTypeAllowsNullorEmpty && (isNull(value) || value.isEmpty()));
    }

    private ResultAndMessage validateLLPartNumber(String aPartNumber, String businessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(!aValidationType.equals(ValidationType.Off)) {
            if(isNull(aPartNumber) && !aValidationType.equals(ValidationType.NullAllow)) {
                resultPair.setMessage("NOT_VALID_VALUE");
                resultPair.setIsSuccessful(false);
            } else {
                GItemMaster aRecord = itemDAO.getItemMaster(aPartNumber, businessUnit);
                boolean isSuccessful = (!isNull(aRecord) && aPartNumber.equals(aRecord.getPartNumber()) && "A".equals(aRecord.getRStatus()));
                if(!isSuccessful) {
                    resultPair.setIsSuccessful(false);
                    switch(aValidationType) {
                        case NullAllow:
                        case Validation:
                            resultPair.message = "NOT_VALID_VALUE";
                            break;
                        case Lookup:
                            resultPair.message = "NOT_FOUND";
                            break;
                        default:
                            break;
                    }
                } else {
                    resultPair.setIsSuccessful(true);
                }
            }
        } else {
            resultPair.setIsSuccessful(true);
        }
        return resultPair;
    }
    
    public ResultAndMessage validatePart(String aPartNumber, String aBusinessUnit, ValidationType aValidationType) {
        return validatePart(null, aPartNumber, aBusinessUnit, aValidationType);
    }

    public ResultAndMessage validatePart(Session session, String aPartNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = session == null
                ? businessUnitService.getBusinessUnitList(aBusinessUnit)
                : businessUnitService.getBusinessUnitListWithSession(session, aBusinessUnit);

        if(commonValidateWithLookupFieldBlankAllowed(aPartNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {

            GItemMaster aRecord = session == null
                    ? itemDAO.getItemMaster(aPartNumber, businessUnits)
                    : itemDAO.getItemMaster(aPartNumber, businessUnits, session);
            resultPair.isSuccessful = (!isNull(aRecord) && aPartNumber.trim().equals(aRecord.getPartNumber().trim()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part number", aPartNumber);
            }
        }

        return resultPair;
    }
    
    public ResultAndMessage validateInventoryItemNumber(String inventoryItemNumber, String businessUnit, ValidationType validationType, String partNumber) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        
        if(commonValidate(inventoryItemNumber, validationType)) {
            resultPair.isSuccessful = true;
        } else {
            TcmInventory inventory = tcmInventoryDAO.getInventoryByItemNumber(inventoryItemNumber, partNumber, businessUnits);
            resultPair.isSuccessful = !isNull(inventory);
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(validationType, "Inventory Number", inventoryItemNumber);
            }
        }
        
        return resultPair;
    }

    public ResultAndMessage validatePartRev(String aPartNumber, String aPartRev, List<String> businessUnits, ValidationType aValidationType) {
        return validatePartRev(null, aPartNumber, aPartRev, businessUnits, aValidationType);
    }

    public ResultAndMessage validatePartRev(Session session, String aPartNumber, String aPartRev, List<String> businessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aPartNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GItemMaster aRecord;
            if(session == null) {
                aRecord = itemDAO.getItemMaster(aPartNumber, businessUnits);
            } else {
                aRecord = itemDAO.getItemMaster(aPartNumber, businessUnits, session);
            }
            if(isNull(aRecord)) {
                resultPair.setIsSuccessful(false);
                if(aValidationType == ValidationType.Lookup) {
                    resultPair.setMessage("NO_CURRENT_PART_REVISION_IS_AVAILABLE_CONTINUE");
                } else {
                    resultPair.setMessage("NO_CURRENT_PART_REVISION_IS_AVAILABLE");
                }
            } else if(StringUtils.equals(aPartRev, aRecord.getPartRevision())) {
                resultPair.setIsSuccessful(true);
            } else {
                resultPair.setIsSuccessful(false);
                if(aValidationType == ValidationType.Lookup) {
                    resultPair.setMessage("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION_CONTINUE");
                } else {
                    resultPair.setMessage("PART_REVISION_DOES_NOT_MATCH_CURRENT_REVISION");
                }
            }

        }

        return resultPair;

    }

    public ResultAndMessage validatePartFamily(String aPartFamily, List<String> businessUnits, ValidationType aValidationType) {
        return validatePartFamily(null, aPartFamily, businessUnits, aValidationType);
    }

    public ResultAndMessage validatePartFamily(Session session, String aPartFamily, List<String> businessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aPartFamily, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> pfList;
            if(session == null) {
                pfList = itemDAO.getPartFamilies(businessUnits);
            } else {
                pfList = itemDAO.getPartFamilies(session, businessUnits);
            }
            resultPair.isSuccessful = (!pfList.isEmpty() && pfList.contains(aPartFamily));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part family", aPartFamily);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validatePartGroup(String aPartGroup, List<String> businessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aPartGroup, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {

            GPartGroup aRecord = gPartGroupDAO.getPartGroup(aPartGroup, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aPartGroup.equals(aRecord.getPartGroup()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part group", aPartGroup);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateFactory(String aFactory, String aBusinessUnit, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName) {
        Session session = sessionFactory.getCurrentSession();
        return validateFactory(session, aFactory, aBusinessUnit, aValidationType, moduleName);
    }

    public ResultAndMessage validateFactory(Session session, String aFactory, String aBusinessUnit, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aFactory, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(session, aBusinessUnit);
            GFactoryCode aRecord = factoryDAO.getFactory(session, aFactory, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aFactory.equals(aRecord.getFactoryCode()) && "A".equals(aRecord.getRStatus()));

            if(resultPair.isSuccessful) {
                switch(moduleName) {
                    case CA:
                        resultPair.isSuccessful = "T".equals(aRecord.getAppliesToCa());
                        break;
                    case IP:
                        resultPair.isSuccessful = "T".equals(aRecord.getAppliesToIp());
                        break;
                    case NC:
                        resultPair.isSuccessful = "T".equals(aRecord.getAppliesToNc());
                        break;
                    case RI:
                        resultPair.isSuccessful = "T".equals(aRecord.getAppliesToRi());
                        break;
                    case DM:
                        resultPair.isSuccessful = "T".equals(aRecord.getAppliesToDm());
                        break;
                    default:
                        break;
                }
            }
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "factory code", aFactory);
            }
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateLocation(String aLocation, String aBusinessUnit, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName, String useContractToLocation, String contract) {
        Session session = sessionFactory.getCurrentSession();
        return validateLocation(session, aLocation, aBusinessUnit, aValidationType, moduleName, useContractToLocation, contract);
    }

    public ResultAndMessage validateLocation(Session session, String aLocation, String aBusinessUnit, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName, String useContractToLocation, String contract) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aLocation, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(StringUtils.isEmpty(aLocation)) {
            resultPair.isSuccessful = false;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(session, aBusinessUnit);

            FindFormLocationCodeRequestDTO req = new FindFormLocationCodeRequestDTO();
            req.setModuleType(moduleName.toString());
            req.setLocationCode(aLocation);
            req.setBusinessUnit(aBusinessUnit);
            req.setUseContractToLocation(useContractToLocation);
            req.setContract(contract);
            req.setIgnoreLikeOp(true);

            List<GLocationCodes> locationCodes = locationDAO.getLocationCodesPerModule(session, businessUnits, req);
            resultPair.isSuccessful = (!locationCodes.isEmpty());
//            GLocationCodes aRecord = locationDAO.getLocation(aLocation, businessUnits);
//            resultPair.isSuccessful = (!isNull(aRecord) && aLocation.equals(aRecord.getLocateCode()) && "A".equals(aRecord.getRStatus()));

        }

        if(!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "location code", aLocation);
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateProgram(String aProgram, String aBusinessUnit, ValidationType aValidationType, String useContractToProgram, String contract, String useProjectToProgram, String project) throws SQLException {
        return validateProgram(null, aProgram, aBusinessUnit, aValidationType, useContractToProgram, contract, useProjectToProgram, project);
    }

    public ResultAndMessage validateProgram(Session session, String aProgram, String aBusinessUnit, ValidationType aValidationType, String useContractToProgram, String contract, String useProjectToProgram, String project) throws SQLException {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(aProgram, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(StringUtils.isEmpty(aProgram)) {
            resultPair.isSuccessful = false;
        } else {
            List<String> businessUnits;
            if(session == null) {
                businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            } else {
                businessUnits = businessUnitService.getBusinessUnitList(session, aBusinessUnit);
            }

            FindFormProgramListRequestDTO req = new FindFormProgramListRequestDTO();
            req.setProgramCode(aProgram);
            req.setUseContractToProgram(useContractToProgram);
            req.setContract(contract);
            req.setUseProjectToProgram(useProjectToProgram);
            req.setProject(project);
            req.setBusinessUnit(aBusinessUnit);
            req.setIgnoreLikeOp(true);
            List<GProgramCode> programCodes;
            if(session == null) {
                programCodes = programDAO.getProgramCodesBasedOnModule(businessUnits, req, userInfo.getLoginId(),
                        aBusinessUnit);
            } else {
                programCodes = programDAO.getProgramCodesBasedOnModule(session, businessUnits, req,userInfo.getLoginId(),
                        aBusinessUnit);
            }

            resultPair.isSuccessful = (!programCodes.isEmpty());

//            GProgramCode aRecord = programDAO.getProgram(aProgram, businessUnits);
//            resultPair.isSuccessful = (!isNull(aRecord) && aProgram.equals(aRecord.getProgramCode()) && "A".equals(aRecord.getRStatus()));
        }

        if(!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "program code", aProgram);
        }

        return resultPair;
    }

//resultPair = validationService.validateProject(aNonconformance.getNcProject(), aNonconformance.getBusinessUnit(), validation, aType.getUseProgramToProject(), aNonconformance.getNcProgramcode());
    public ResultAndMessage validateProject(String aProject, String aBusinessUnit, ValidationType aValidationType, String useProgramToProject, String programCode) {
        return validateProject(null, aProject, aBusinessUnit, aValidationType, useProgramToProject, programCode);
    }

    public ResultAndMessage validateProject(Session session, String aProject, String aBusinessUnit, ValidationType aValidationType, String useProgramToProject, String programCode) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aProject, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(StringUtils.isEmpty(aProject)) {
            resultPair.isSuccessful = false;
        } else {
            List<String> businessUnits;
            if(session == null) {
                businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            } else {
                businessUnits = businessUnitService.getBusinessUnitList(session, aBusinessUnit);
            }

            FindFormProjectListRequestDTO req = new FindFormProjectListRequestDTO();
            req.setProject(aProject);
            req.setUseProgramToProject(useProgramToProject);
            req.setProgramCode(programCode);
            req.setBusinessUnit(aBusinessUnit);
            List<GProject> projects;
            if(session == null) {
                projects = projectDAO.getProjectCodesPerModule(businessUnits, req, null, null);
            } else {
                projects = projectDAO.getProjectCodesPerModule(session, businessUnits, req, null, null);
            }
            resultPair.isSuccessful = (!projects.isEmpty());

        }

        if(!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "project", aProject);
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validatePartCriticality(String aPartCriticality, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aPartCriticality, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GPartCriticality aRecord = partCriticalityDAO.getPartCriticality(aPartCriticality, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aPartCriticality.equals(aRecord.getPartCriticalityCode()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part criticality code", aPartCriticality);
            }
        }
        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateWorkCenter(String aWorkCenter, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aWorkCenter, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GWorkCenter aRecord = workCenterDAO.getWorkCenter(aWorkCenter, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aWorkCenter.equals(aRecord.getWorkCenter()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work center", aWorkCenter);
            }
        }
        return resultPair;
    }

    public PartNumberValidationResponseDTO validatePartNumber(String partNumber, String businessUnit) {
        PartNumberValidationResponseDTO partNumberValidationResponseDTO = new PartNumberValidationResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);

        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);
        if(gItemMaster == null) {
            partNumberValidationResponseDTO.setIsValid(false);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
        } else {
            partNumberValidationResponseDTO.setIsValid(true);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
            partNumberValidationResponseDTO.setTraceBySerialNumber(gItemMaster.getTraceBySerialNumber());
            partNumberValidationResponseDTO.setTraceByHeatCode(gItemMaster.getTraceByHeatCode());
            partNumberValidationResponseDTO.setTraceByLotCode(gItemMaster.getTraceByLotCode());
            partNumberValidationResponseDTO.setTraceByDateCode(gItemMaster.getTraceByDateCode());
            partNumberValidationResponseDTO.setPartNumber(gItemMaster.getPartNumber());
            partNumberValidationResponseDTO.setPartDesc(gItemMaster.getPartDesc());
        }
        return partNumberValidationResponseDTO;
    }

    public ResultAndMessage validateWorkOrder(String value, String aBusinessUnit, ValidationType aValidationType) {
        return validateWorkOrder(value, aBusinessUnit, aValidationType, null);
    }

    public ResultAndMessage validateWorkOrder(String value, String aBusinessUnit, ValidationType aValidationType, String partNumber) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GWorkOrders aRecord = workOrderDAO.getGWorkOrder(value, aBusinessUnit);
            if (!isNullorEmpty(partNumber) && !isNull(aRecord) && !partNumber.equals(aRecord.getPartNumber())) {
                aRecord = null;
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getWorkOrder()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work order", value);
            }
        }

        return resultPair;
    }

    // EnumTypes.MODULE_NAME moduleName, String useFactoryToOperation, String factory) {
    public ResultAndMessage validateOperation(String value, String aBusinessUnit, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName, String useFactoryToOperation, String factory) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(StringUtils.isEmpty(value)) {
            resultPair.isSuccessful = false;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            OperationCodeQueryRequestDTO request = new OperationCodeQueryRequestDTO();
            request.setOperationCode(value);
            request.setBusinessUnit(aBusinessUnit);
            switch(moduleName) {
                case NC:
                    request.setAppliesToNc("T");
                    break;
                case IP:
                    request.setAppliesToIp("T");
                    break;
//                case SN:
//                    request.setAppliesRouting("T");
//                    break; 
                default:
                    break;
            }
            request.setUseFactoryToOperation(useFactoryToOperation);
            request.setFactory(factory);
            List<GOperation> operations = operationDAO.getOperationCodes(request, businessUnits);

            resultPair.isSuccessful = (!operations.isEmpty());
//            GOperation aRecord = operationDAO.getOperation(value, businessUnits);
//            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getOperationCode()) && "A".equals(aRecord.getRStatus()));
        }

        if(!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "operation code", value);
        }

        return resultPair;
    }

    public ResultAndMessage validateDefectCode(String moduleType, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GDefectCodes aRecord = defectCodesDAO.getDefectCode(moduleType, value, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getDefectCode()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Defect Code", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateToolNumber(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtMaster toolRecord = toolDAO.getToolNumber(value, aBusinessUnit);
            resultPair.isSuccessful = (!isNull(toolRecord) && value.equals(toolRecord.getToolNum()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Tool Number", value);
            }
        }

        return resultPair;
    }

    public UlLlDupCheckResponseDTO upperLevelLowerLevelDupCheck(TraceableConfigurationGetRequestDTO requestDTO) {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationGetRequestDTO.class));
        }
        UlLlDupCheckResponseDTO ulLlDupCheckResponseDTO = new UlLlDupCheckResponseDTO();
        BeanUtils.copyProperties(ulLlDupCheckResponseDTO, requestDTO);
        BigDecimal duplicateCount = BigDecimal.ZERO;
        ulLlDupCheckResponseDTO.setDuplicateCount(duplicateCount.longValue());

        List<String> businessUnits = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());
        GItemMaster gItemMaster = itemDAO.getItemMaster(requestDTO.getPartNumber(), businessUnits);
        ulLlDupCheckResponseDTO.setAllowDupLlForAQty(isNull(gItemMaster) ? "F" : gItemMaster.getAllowDupLlForAQty());
        ulLlDupCheckResponseDTO.setAllowDupLlForQty((isNull(gItemMaster) ||  "F".equals(gItemMaster.getAllowDupLlForAQty()) || isNull(gItemMaster.getAllowDupLlForQty()))
                ? 1L : gItemMaster.getAllowDupLlForQty());
        
        List<SnUpperLevel> snUpperLevelList = itemDAO.getLevels(requestDTO.getBusinessUnit(), requestDTO.getSerialNumber(), requestDTO.getUlsn(), requestDTO.getPartNumber());
        if(snUpperLevelList.isEmpty()) {
            ulLlDupCheckResponseDTO.setResult(false);
            return ulLlDupCheckResponseDTO;
        } else {
            SnUpperLevel snUpperLevel = snUpperLevelList.get(0);
            ulLlDupCheckResponseDTO.setResult(true);
            ulLlDupCheckResponseDTO.setUlPartNumber(snUpperLevel.getUlPartNumber());
            ulLlDupCheckResponseDTO.setUlSerialNumber(snUpperLevel.getUlSerialNumber());
            ulLlDupCheckResponseDTO.setUlRev(snUpperLevel.getUlRev());
            ulLlDupCheckResponseDTO.setDuplicateCount(1L);  //At least one at this point. If the Item Master duplicate parameter is not enabled then a count of one to indicate a duplicate is all we need.


            //mob 7/15/16 #32909: I believe we should check AllowDupLlForAQty flag first
            if(gItemMaster != null) {

                duplicateCount = itemDAO.getUlLlDupCount(requestDTO.getSerialNumber(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), requestDTO.getUlsn());
                if(duplicateCount != null) {
                    //mwi 6/16/2016 #32861 - changed the comparison to match the thick client.
                    if(ulLlDupCheckResponseDTO.getAllowDupLlForQty() < (duplicateCount.longValue() + 1)) {
                        ulLlDupCheckResponseDTO.setResult(true);
                    } else {
                        ulLlDupCheckResponseDTO.setResult(false);
                    }
                    ulLlDupCheckResponseDTO.setDuplicateCount(duplicateCount.longValue());
                }
            }
        }
        return ulLlDupCheckResponseDTO;
    }

    public String validateSkillLevel(List<GSkillsToEmp> userSkills, String expectedSkill) {
        String response = "";
        if(!isNullorEmpty(expectedSkill)) {
            Optional<GSkillsToEmp> optional = userSkills.stream()
                    .filter(x -> expectedSkill.equalsIgnoreCase(x.getSkillLevel())).findFirst();
            if(!optional.isPresent()) {
                //response = "You have not been assigned the required Skill Level (".concat(expectedSkill).concat(") or the required Skill Level has expired.");
                response = expectedSkill;
            }
        }
        return response;
    }

    public ToolNumberEnteredValidateResponseDTO validateToolNumberEntered(ToolNumberEnteredValidateRequestDTO req) throws SQLException {
        if(isNull(req)) {
            throw new IllegalArgumentException(objToString(req, ToolNumberEnteredValidateRequestDTO.class));
        }
        if(isNull(req.getSkillsToEmpList())) {
            List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(userInfo.getLoginId(), userInfo.getBusinessUnit());
            req.setSkillsToEmpList(gSkillsToEmpList);
        }
        ToolNumberEnteredValidateResponseDTO response = new ToolNumberEnteredValidateResponseDTO();
        response.setValidated(false);
        response.setAskToContinue(false);
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        StringBuilder message = new StringBuilder(2048);

        if(StringUtils.isEmpty(req.getToolNum())) {  //Blanks are not allowed despite any null allow validation setting.
            message.append("Please enter a valid Asset Number.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        } else {
            ValidationType gageValidate = ValidationType.fromString(req.getGageValidate());
            ResultAndMessage rep = validateToolNumber(req.getToolNum(), req.getBusinessUnit(), gageValidate);
            if(rep.isSuccessful == false) {
                message.append(rep.message);
                if("L".equals(req.getGageValidate())) {
                    response.setAskToContinue(true);
                }
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            } else {
                //Get tool record
                GtMaster toolRecord = toolDAO.getToolNumber(req.getToolNum(), req.getBusinessUnit());
                List<GtPreventMaintenance> toolRecordPreventMaintenances = gtPreventMaintenanceDAO.getGtPreventMaintenance(toolRecord.getBusinessUnit(), toolRecord.getToolNum(), 0);

                if(!isNull(toolRecord)) {
                    response.setToolNumDesc(toolRecord.getToolNumDesc());
                    Date currentDBDate = dateUtils.getCurrentUTCDate();
                    //Over due for calibration
                    boolean done = false;
                    if(toolRecord.getCalDueDate() != null && toolRecord.getCalDueDate().before(currentDBDate)) {
                        if(gageValidate.equals(ValidationType.Lookup)) {
                            message.append(PropertyUtil.getString("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM"));
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            response.setAskToContinue(true);
                        } else if(gageValidate.equals(ValidationType.Validation) || gageValidate.equals(ValidationType.NullAllow)) {
                            message.append("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM_CANNOT_BE_USED");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            response.setAskToContinue(false);
                            done = true;
                        }
                    }
                    if(!done && !isNull(toolRecordPreventMaintenances)) {
                        boolean hasOverDuePM = toolRecordPreventMaintenances.stream().anyMatch(x -> x.getPmDueDate() != null && x.getPmDueDate().before(currentDBDate));

                        if(hasOverDuePM) {
                            if(gageValidate.equals(ValidationType.Lookup)) {
                                message.append(PropertyUtil.getString("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM"));
                                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                                response.setAskToContinue(true);
                            } else if(gageValidate.equals(ValidationType.Validation) || gageValidate.equals(ValidationType.NullAllow)) {
                                message.append("ASSET_NUMBER_IS_DUE_FOR_CAL_AND_OR_PM_CANNOT_BE_USED");
                                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                                response.setAskToContinue(false);
                                done = true;
                            }
                        }
                    }
                    if(!done && toolRecord.getGtStatusCode() != null) {
                        //Get tool status record.
                        GtStatus gtToolStatusRecord = toolDAO.getToolStatus(toolRecord.getGtStatusCode(), req.getBusinessUnit());
                        if(!isNull(gtToolStatusRecord) && "T".equalsIgnoreCase(gtToolStatusRecord.getPreventModUsage())) {
                            //Check Prevent mod usage
                            message.append(String.format("Asset %s is currently set to a Status which is marked as Prevent Usage. Cannot Record the tool.  ", req.getToolNum()));
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            response.setAskToContinue(false);
                            done = true;
                        }
                    }
                    if(!done) {
                        //Failed Calibration ref. #24195
                        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
                        GtType gtTypeRecord = gtTypeDAO.getGtType(toolRecord.getGtype(), req.getBusinessUnit(), businessUnits);
                        if(!isNull(gtTypeRecord) && "F".equalsIgnoreCase(toolRecord.getPassFail()) && "F".equalsIgnoreCase(gtTypeRecord.getAlwRecToolIfCalFail())) {
                            message.append(String.format("The Asset Number %s have failed calibration inspection. Due to GT Type setup, the Record Tool(s) Usage cannot be done at this time.  ", req.getToolNum()));
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            response.setAskToContinue(false);
                            done = true;
                        }
                    }
                    if(!done) {
                        String skillMsg = validateSkillLevel(req.getSkillsToEmpList(), toolRecord.getSkillLevel());
                        if(StringUtils.isNotEmpty(skillMsg)) {
                            message = message.append(String.format("This Asset Recording is not allowed.  The Skill Level '%s' is not obtained or Skill is expired.  ", skillMsg));
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            response.setAskToContinue(false);
                            done = true;
                        }
                    }
                    if(response.isAskToContinue()) {
                        message.append("Do you wish to continue?");
                    }
                    if(message.toString().equals("")) {
                        response.setValidated(true);
                    }
                } else {  //Tool doesn't exist in TIPQA but there is no validation required, so pass validation.
                    response.setValidated(true);
                }
            }
        }
        String s = message.toString().equals("") ? null : message.toString();  //Return null not empty string if there is validation errors.
        response.setMessage(s);
        return response;
    }
    
    public ResultAndMessage validateSupplierByToolManufacturing(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GVendor aRecord;
            aRecord = supplierDAO.getSupplier(value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getVNumber()) && "T".equals(aRecord.getToolMfgOnly()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Supplier number", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateSupplier(String value, String aBusinessUnit, ValidationType aValidationType) {
        return validateSupplier(null, value, aBusinessUnit, aValidationType);
    }

    public ResultAndMessage validateSupplier(Session session, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GVendor aRecord;
            if(session == null) {
                aRecord = supplierDAO.getSupplier(value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            } else {
                aRecord = supplierDAO.getSupplier(session, value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getVNumber()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Supplier number", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateSupplierSite(String value, String aBusinessUnit, ValidationType aValidationType, String supplierNumber) {
        return validateSupplierSite(null, value, aBusinessUnit, aValidationType, supplierNumber);
    }

    public ResultAndMessage validateSupplierSite(Session session, String value, String aBusinessUnit, ValidationType aValidationType, String supplierNumber) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(aBusinessUnit);
            String masterBusinessUnit = gBusinessUnit.getParentBu() == null ? "" : gBusinessUnit.getParentBu();
            List<String> siteCodes;
            if(session == null) {
                siteCodes = supplierDAO.getSupplierSiteCodes(supplierNumber, aBusinessUnit, masterBusinessUnit);
            } else {
                siteCodes = supplierDAO.getSupplierSiteCodes(session, supplierNumber, aBusinessUnit, masterBusinessUnit);
            }
            resultPair.isSuccessful = (!siteCodes.isEmpty() && siteCodes.contains(value));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "SiteCode", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateReceiver(String value, String aBusinessUnit, ValidationType aValidationType) {
        return validateReceiver(value, aBusinessUnit, aValidationType, null);
    }

    public ResultAndMessage validateReceiver(String value, String aBusinessUnit, ValidationType aValidationType, String partNumber) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            RiRecord aRecord = receivingDAO.getRiRecord(aBusinessUnit, 0L, value);
            if (!isNullorEmpty(partNumber) && !isNull(aRecord) && !partNumber.equals(aRecord.getPartNumber())) {
                aRecord = null;
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getReceiverNum()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Receiver number", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateSupplierType(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<SrVendorType> srVendorTypeList = supplierTypeDAO.getSupplierTypes(businessUnits, "A", value, "");
            resultPair.isSuccessful = (srVendorTypeList != null && srVendorTypeList.size() > 0);
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Supplier Type", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateContract(String value, String businessUnit, List<String> aBusinessUnits, ValidationType aValidationType) {
        return validateContract(null, value, businessUnit, aBusinessUnits, aValidationType);
    }

    public ResultAndMessage validateContract(Session session, String value, String businessUnit, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GProject aRecord;
            if(session == null) {
                aRecord = projectDAO.getContract(value, businessUnit, aBusinessUnits);
            } else {
                aRecord = projectDAO.getContract(session, value, businessUnit, aBusinessUnits);
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getContract()) && "A".equals(aRecord.getrStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Contract", value);
            }
        }

        return resultPair;
    }
    public ResultAndMessage validatePriorityRating(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        return validatePriorityRating(null, value, aBusinessUnits, aValidationType);
    }

    public ResultAndMessage validatePriorityRating(Session session, String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<GProject> aRecord;
            if(session == null) {
                aRecord = projectDAO.getContractList(null, null, value, "A", aBusinessUnits, null);
            } else {
                aRecord = projectDAO.getContractList(session, null, null, value, "A", aBusinessUnits, null);
            }
            resultPair.isSuccessful = (!isNull(aRecord) && (!aRecord.isEmpty()) && "A".equals(aRecord.get(0).getrStatus()) && value.equals(aRecord.get(0).getPriorityRating()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Priority Rating", value);
            }
        }

        return resultPair;
    }
    public ResultAndMessage validateDmCategoryCode(String value, List<String> aBusinessUnits, ValidationType aValidationType, String dmType) {
        return validateDmCategoryCode(null, value, aBusinessUnits, aValidationType, dmType);
    }

    public ResultAndMessage validateDmCategoryCode(Session session, String value, List<String> aBusinessUnits, ValidationType aValidationType, String dmType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<DmCategory> aRecord;
            if(session == null) {
                aRecord = dmCategoryDAO.getDMCategoryList(aBusinessUnits, value, null, dmType, "A");
            } else {
                aRecord = dmCategoryDAO.getDMCategoryList(session, aBusinessUnits, value, null, dmType, "A");
            }
            resultPair.isSuccessful = (!isNull(aRecord) && (!isNullorEmpty(value)) && (!aRecord.isEmpty()) && value.equals(aRecord.get(0).getDmCategory()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "DM Category Code", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateManufacturerSite(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            ChManufacturerSite aRecord;
            aRecord = chManufacturerSiteDao.getManufacturerSite(value, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getManufactureSite()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "ManufacturingSite", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateComplaintCode(String value, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            // as the field is a dropdown field and use can not type/copy-paste value into the field, the validation checks whether the field has any value of not
            resultPair.isSuccessful = (!isNullorEmpty(value));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "complaintCode", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateEnvironmentCode(String value, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            // as the field is a dropdown field and use can not type/copy-paste value into the field, the validation checks whether the field has any value of not
            resultPair.isSuccessful = (!isNullorEmpty(value));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "environment", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateProductGroup(String value, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            // as the field is a dropdown field and use can not type/copy-paste value into the field, the validation checks whether the field has any value of not
            resultPair.isSuccessful = (!isNullorEmpty(value));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "productGroup", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateProductSubGroup(String value, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            // as the field is a dropdown field and use can not type/copy-paste value into the field, the validation checks whether the field has any value of not
            resultPair.isSuccessful = (!isNullorEmpty(value));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "productSubGroup", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateWarehouse(String warehouse, List<String> aBusinessUnits, ValidationType aValidationType) {
        return validateWarehouse(null, warehouse, aBusinessUnits, aValidationType);
    }

    public ResultAndMessage validateWarehouse(Session session, String warehouse, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(warehouse, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(StringUtils.isEmpty(warehouse)) {
            resultPair.isSuccessful = false;
        } else {
            List<GWarehouse> list;
            if (!isNull(session)) {
                list = warehouseDAO.getWarehouseList(session, aBusinessUnits, warehouse, null, null, null, null);
            } else {
                list = warehouseDAO.getWarehouseList(aBusinessUnits, warehouse, null, null, null, null);
            }
            resultPair.isSuccessful = (list.size() > 0);
        }

        if(!resultPair.isSuccessful) {
            resultPair.message = constructFailMessage(aValidationType, "Warehouse", warehouse);
        }

        return resultPair;
    }

    public ResultAndMessage validateManufacturer(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        return validateManufacturer(null, value, aBusinessUnits, aValidationType);
    }

    public ResultAndMessage validateManufacturer(Session session, String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GManufacturer aRecord;
            if(session == null) {
                aRecord = gManufacturerDAO.getManufacturer(value, aBusinessUnits);
            } else {
                aRecord = gManufacturerDAO.getManufacturer(session, value, aBusinessUnits);
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getManufacturer()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Manufacturer", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateCustomer(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        return validateCustomer(null, value, aBusinessUnits, aValidationType);
    }
    public ResultAndMessage validateCustomer(Session session, String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GCustomer aRecord = session == null
                    ? customerDAO.getCustomerRecord(value, aBusinessUnits)
                    : customerDAO.getCustomerRecord(value, aBusinessUnits, session);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getCustomerNumber()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Customer", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateCustomerType(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            ChCustomerType aRecord = customerDAO.getCustomerType(value, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getCustomerType()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Customer Type", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateInstitution(String institution, String customerNumber, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(institution, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GCustomerSites customerSite = customerDAO.getDefaultCustomerSite(customerNumber, aBusinessUnits);
            resultPair.isSuccessful = (
                            !isNull(customerSite)
                            && institution.equals(customerSite.getInstitution())
                            && "A".equals(customerSite.getRStatus())
            );
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Institution", institution);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateFracasIdentifier(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GFracasIdentifier aRecord = fracasIdentifierDAO.getFracasIdentifier(value, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getFracasIdentifier()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "FRACAS Identifier", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateChSource(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            ChSource aRecord = chSourceDAO.getChSource(value, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getSourceCode()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Source Code", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateLoginidBum(String value, String aBusinessUnit, ValidationType aValidationType) {
        return validateLoginidBum(null, value, aBusinessUnit, aValidationType);
    }

    public ResultAndMessage validateLoginidBum(Session session, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            AcIdsBum aRecord = session == null
                    ? businessUnitDAO.getAcIdsBum(value, aBusinessUnit)
                    : businessUnitDAO.getAcIdsBum(session, value, aBusinessUnit);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getLoginid()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "LoginId", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateApprGrp(Session session, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = session == null
                ? businessUnitService.getBusinessUnitList(aBusinessUnit)
                : businessUnitService.getBusinessUnitListWithSession(session, aBusinessUnit);

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GApprGroups aRecord = gApprovalGroupsDAO.getGApprovalGroups(session, businessUnits, value, "A");
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getApprovalGroup()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Approval Group", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateLoginidBumOrApprGrp(Session session, String value, String aBusinessUnit, ValidationType aValidationType) {
        return TipUtils.isApprovalGroup(value)
                ? validateApprGrp(session, value, aBusinessUnit, aValidationType)
                : validateLoginidBum(session, value, aBusinessUnit, aValidationType);
    }

    public ResultAndMessage validateProcessCode(String value, List<String> businessUnitList, ValidationType aValidationType, EnumTypes.MODULE_NAME moduleName, boolean isNcIdent) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GProcessCodes aRecord = gProcessCodesDAO.getProcessCode(value, businessUnitList, moduleName, isNcIdent);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getProcessCode()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Process Code", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateBinLocationCode(String value, List<String> businessUnitList, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GBinLocationCodes aRecord = gBinLocationCodesDAO.getBinLocationCode(value, businessUnitList);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getBinLocationCode()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Bin Location Code", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validatePoNumberSupplierCombination(String poNumber, Long poLineNumber, Long poReleaseNum, String supplier, String businessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidate(poNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else if(poLineNumber == null) {
            resultPair.isSuccessful = false;
            resultPair.message = constructFailMessage(aValidationType, "Po Line Number", poLineNumber.toString());
        } else if(poReleaseNum == null) {
            resultPair.isSuccessful = false;
            resultPair.message = constructFailMessage(aValidationType, "Po Release Number", poReleaseNum.toString());
        } else {
            RiPoLineItem aRecord = riPoLineItemDAO.getSiRecordsForPOWithSupplier(businessUnit, poNumber, poLineNumber.longValue(), poReleaseNum.longValue(), supplier);
            resultPair.isSuccessful = (!isNull(aRecord) && poNumber.equals(aRecord.getPoNumber()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Po Number", poNumber);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validatePoNumberLineCombination(String poNumber, Long poLineNumber, String businessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidate(poNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        }
        else if(poLineNumber == null){
            resultPair.isSuccessful = false;
            resultPair.message = constructFailMessage(aValidationType, "Po Number / Po Line", poNumber);
        }else {
            List<RiPoLineItem> aRecordList = riPoLineItemDAO.getSiRecordsForPoLineAndPoLineNum(businessUnit, poNumber, poLineNumber);
            RiPoLineItem aRecord = aRecordList.isEmpty() ? null: aRecordList.get(0);
            resultPair.isSuccessful = (!isNull(aRecord) && poNumber.equals(aRecord.getPoNumber()) && poLineNumber.equals(aRecord.getPoLine()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Po Number / Po Line", poNumber);
            }
        }
        return resultPair;
    }
    public ResultAndMessage validatePOWithoutPOLineAndReleaseNum(String poNumber, String businessUnit,  ValidationType aValidationType, boolean isFromInterface) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(poNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            RiPoLineItem aRecord;
            List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
            aRecord = riPoLineItemDAO.getPORecordsWithoutPOLineAndReleaseNum(businessUnits, poNumber);
            resultPair.isSuccessful = (!isNull(aRecord) && poNumber.equals(aRecord.getPoNumber()));

            if (resultPair.isSuccessful && !isFromInterface && userInfo.isSupplierLogin()) {
                boolean hasAccessToPo = false;
                Map<String, Set<String>> siteCodesBySupplierNum = userInfo.getSiteCodesBySupplierNum();
                Set<String> supplierList = siteCodesBySupplierNum.keySet();
                if(!isNullorEmpty(aRecord.getSupplier()) && supplierList.contains(aRecord.getSupplier())) {
                    if(!userInfo.isActivateSupplierBySiteCode()) {
                        hasAccessToPo = true;
                    } else {
                        Set<String> siteCodes = siteCodesBySupplierNum.get(aRecord.getSupplier());
                        if(!isNullorEmpty(aRecord.getSiteCode()) && siteCodes.contains(aRecord.getSiteCode())) {
                            hasAccessToPo = true;
                        }
                    }
                }
                resultPair.isSuccessful = hasAccessToPo;
            }
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "PO Number", poNumber);
            }
        }
        return resultPair;
    }


    public ResultAndMessage validatePO(String poNumber, Long poLine, Long releaseNum, String businessUnit, String usePOLineForSI, ValidationType aValidationType, boolean isFromInterface) {
        return validatePO(null, poNumber, poLine, releaseNum, businessUnit, usePOLineForSI, aValidationType, isFromInterface);
    }

    public ResultAndMessage validatePO(Session session, String poNumber, Long poLine, Long releaseNum, String businessUnit, String usePOLineForSI, ValidationType aValidationType, boolean isFromInterface) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(poNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            if(isNullorEmpty(poNumber) || ("T".equals(usePOLineForSI) && poLine == null) || releaseNum == null) {
                resultPair.isSuccessful = false;
            } else {
                RiPoLineItem aRecord;
                List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
                if(session == null) {
                    aRecord = riPoLineItemDAO.getSiRecordsForPO(businessUnits, poNumber, poLine == null ? 0L : poLine, usePOLineForSI, releaseNum);
                } else {
                    aRecord = riPoLineItemDAO.getSiRecordsForPO(session, businessUnits, poNumber, poLine == null ? 0L : poLine, usePOLineForSI, releaseNum);
                }
                resultPair.isSuccessful = (!isNull(aRecord) && poNumber.equals(aRecord.getPoNumber()));

                if(resultPair.isSuccessful && !isFromInterface && userInfo.isSupplierLogin()) {
                    boolean hasAccessToPo = false;
                    Map<String, Set<String>> siteCodesBySupplierNum = userInfo.getSiteCodesBySupplierNum();
                    Set<String> supplierList = siteCodesBySupplierNum.keySet();
                    if(!isNullorEmpty(aRecord.getSupplier()) && supplierList.contains(aRecord.getSupplier())) {
                        if(!userInfo.isActivateSupplierBySiteCode()) {
                            hasAccessToPo = true;
                        } else {
                            Set<String> siteCodes = siteCodesBySupplierNum.get(aRecord.getSupplier());
                            if(!isNullorEmpty(aRecord.getSiteCode()) && siteCodes.contains(aRecord.getSiteCode())) {
                                hasAccessToPo = true;
                            }
                        }
                    }
                    resultPair.isSuccessful = hasAccessToPo;
                }
            }

            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "PO Number", poNumber);
            }
        }
        return resultPair;
    }

    //mob 11/1/2016 #30249
    public String validateAsset(AssetRequestDTO asset, GtMaster tool) throws InstantiationException, IllegalAccessException, SQLException, Exception {
        ResultAndMessage resultPair;
        StringBuilder sb = new StringBuilder();
        List<ResultAndMessage> resultPairs;

        String toolType = tool.getGtype();
        String stockRoom = tool.getStockRoom();

        /** TODO!!! How do we get Master Business Unit? */
        GtType gtType = toolDAO.getGtType(toolType, asset.getBusinessUnit(), null /* asset.getMasetBusinessUnit() */);

        resultPair = validateAssetEmployee(asset, gtType, toolType);
        if(!resultPair.isSuccessful) {
            return resultPair.message;
        }

        resultPair = checkToolAvailable(asset, asset.getToolNum(), toolType, asset.getTransactionType());
        if(!resultPair.isSuccessful) {
            sb.append(resultPair.message);
        }

        if(asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)) {
            resultPairs = checkSubToolAvailable(asset, toolType, asset.getTransactionType());
            if(!resultPairs.isEmpty()) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }

            resultPair = validatePreventUsage(asset, toolType, stockRoom);
            if(!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPair = validateRecalcDueDate(asset, tool, gtType);
            if(!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            //re-using the exising code for skill level / expired skills validation
            String skillMsg = validateSkillLevel(
                    userDAO.getGSkillsToEmpList(asset.getRequestingEmployee(),
                            asset.getBusinessUnit()),
                    tool.getSkillLevel());
            if(!skillMsg.isEmpty()) {
                sb.append(skillMsg);
            }

            resultPair = validateFailedCalibration(asset, tool, gtType);
            if(!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPairs = validateCalibrationCheckOut(asset, tool, gtType);
            if(!resultPair.isSuccessful) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }

            resultPair = validateTestStation(asset, gtType);
            if(!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }
        } else if(asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE)) {
            resultPair = validateMaintenanceDetails(asset);
            if(!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPairs = validateCalibrationCheckIn(asset, tool, gtType);
            if(!resultPairs.isEmpty()) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }
        }

        return sb.toString().trim();
    }
    
//    public String validateAssetForWeb(AssetRequestDTO asset, GtMaster tool) throws InstantiationException, IllegalAccessException, SQLException, Exception {
//        ResultAndMessage resultPair;
//        StringBuilder sb = new StringBuilder();
//        List<ResultAndMessage> resultPairs;
//
//        String toolType = tool.getGtype();
//        String stockRoom = tool.getStockRoom();
//
//        /** TODO!!! How do we get Master Business Unit? */
//        GtType gtType = toolDAO.getGtType(toolType, asset.getBusinessUnit(), null /* asset.getMasetBusinessUnit() */);
//
////        resultPair = validateAssetEmployee(asset, gtType, toolType);
////        if(!resultPair.isSuccessful) {
////            return resultPair.message;
////        }
//
//        resultPair = checkToolAvailable(asset, asset.getToolNum(), toolType, asset.getTransactionType());
//        if(!resultPair.isSuccessful) {
//            sb.append(resultPair.message);
//        }
//
//        if(asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)) {
//            resultPairs = checkSubToolAvailable(asset, toolType, asset.getTransactionType());
//            if(!resultPairs.isEmpty()) {
//                resultPairs.stream().forEach(rp -> sb.append(rp.message));
//            }
//
//            resultPair = validatePreventUsage(asset, toolType, stockRoom);
//            if(!resultPair.isSuccessful) {
//                sb.append(resultPair.message);
//            }
//
//            resultPair = validateRecalcDueDate(asset, tool, gtType);
//            if(!resultPair.isSuccessful) {
//                sb.append(resultPair.message);
//            }
//
//            //re-using the exising code for skill level / expired skills validation
//            String skillMsg = validateSkillLevel(
//                    userDAO.getGSkillsToEmpList(asset.getRequestingEmployee(),
//                            asset.getBusinessUnit()),
//                    tool.getSkillLevel());
//            if(!skillMsg.isEmpty()) {
//                sb.append(skillMsg);
//            }
//
//            resultPair = validateFailedCalibration(asset, tool, gtType);
//            if(!resultPair.isSuccessful) {
//                sb.append(resultPair.message);
//            }
//
//            resultPairs = validateCalibrationCheckOut(asset, tool, gtType);
//            if(!resultPair.isSuccessful) {
//                resultPairs.stream().forEach(rp -> sb.append(rp.message));
//            }
//
//            resultPair = validateTestStation(asset, gtType);
//            if(!resultPair.isSuccessful) {
//                sb.append(resultPair.message);
//            }
//        } else if(asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE)) {
//            resultPair = validateMaintenanceDetails(asset);
//            if(!resultPair.isSuccessful) {
//                sb.append(resultPair.message);
//            }
//
//            resultPairs = validateCalibrationCheckIn(asset, tool, gtType);
//            if(!resultPairs.isEmpty()) {
//                resultPairs.stream().forEach(rp -> sb.append(rp.message));
//            }
//        }
//
//        return sb.toString().trim();
//    }


    private List<ResultAndMessage> checkSubToolAvailable(AssetRequestDTO asset, String toolType, ASSET_TRANSACTION_TYPE assetTranType) throws InstantiationException, IllegalAccessException {
        ResultAndMessage resultPair;
        List<ResultAndMessage> resultPairs = new ArrayList();
        List<GtTstStation> gtTstStations = toolDAO.getGtTstStations(asset.getToolNum(), asset.getBusinessUnit());
        for(GtTstStation gtTstStation : gtTstStations) {
            resultPair = checkToolAvailable(asset, gtTstStation.getSubToolNum(), toolType, assetTranType);
            if(!resultPair.isSuccessful) {
                resultPairs.add(resultPair);
            }
        }
        return resultPairs;
    }

    private ResultAndMessage checkToolAvailable(AssetRequestDTO asset, String toolNum, String toolType, ASSET_TRANSACTION_TYPE assetTranType) throws InstantiationException, IllegalAccessException {
        ResultAndMessage resultPair;
        //GT_TOOL_USE
        resultPair = validateToolUse(GtToolUse.class, asset, toolNum, toolType, assetTranType, "checked out");
        /** TODO!!! Currently commented out these validations until figure out
         * the issue in toolDAO.getGtUseObject for GtVendUse */
//	//GT_VEND_USE
        if(resultPair.isSuccessful) {
            resultPair = validateToolUse(GtVendUse.class, asset, toolNum, toolType, assetTranType, "checked out to vendor");
            //GT_TRANS_USE
            if(resultPair.isSuccessful) {
                resultPair = validateToolUse(GtTransUse.class, asset, toolNum, toolType, assetTranType, "transferred out");
                //GT_CUST_TRANS
                if(resultPair.isSuccessful) {
                    resultPair = validateToolUse(GtCustTrans.class, asset, toolNum, toolType, assetTranType, "checked out to Customer");
                }
            }
        }
        return resultPair;
    }

    private <T> ResultAndMessage validateToolUse(Class<T> classType, AssetRequestDTO asset,
            String toolNum, String toolType, ASSET_TRANSACTION_TYPE assetTranType, String msgExt) throws InstantiationException, IllegalAccessException {

        ResultAndMessage resultPair = new ResultAndMessage();
        T gtObj = toolDAO.getGtUseObject(classType, toolNum, toolType, asset.getBusinessUnit());
        resultPair.isSuccessful = isNull(gtObj);
        if(!resultPair.isSuccessful) {
            //get the out employee via reflection
            BeanWrapper brToolUse = new BeanWrapperImpl(gtObj);
            java.beans.PropertyDescriptor pd = brToolUse.getPropertyDescriptor("outEmployee");
            Object outEmployeeVal = brToolUse.getPropertyValue(pd.getName());
            pd = brToolUse.getPropertyDescriptor("toolNumStatus");
            Object toolNumStatusVal = brToolUse.getPropertyValue(pd.getName());
            if((assetTranType.equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)) && ("O".equals(toolNumStatusVal))) {
                resultPair.message = String.format(CHK_TOOL_AVAILAIBLE, toolNum, msgExt, outEmployeeVal);
            } else if((assetTranType.equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE)) && ("I".equals(toolNumStatusVal))) {
                resultPair.message = String.format(CHK_TOOL_AVAILAIBLE_EMP, toolNum, outEmployeeVal);
            } else {
                resultPair.isSuccessful = true;
            }

        }
        return resultPair;
    }

    private ResultAndMessage validatePreventUsage(AssetRequestDTO asset, String toolType, String stockRoom) {
        ResultAndMessage resultPair = new ResultAndMessage();

        resultPair.isSuccessful = !toolDAO.getPreventTransCheckOut(asset.getToolNum(), toolType, stockRoom, asset.getBusinessUnit());
        if(!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_PREVENT_USAGE, asset.getToolNum());
        }
        return resultPair;
    }

    private ResultAndMessage validateRecalcDueDate(AssetRequestDTO asset, GtMaster tool, GtType gtType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        resultPair.isSuccessful = ("F".equals(gtType.getCalDueOnRecalcStatus()) || ("F".equals(tool.getRecalcCalDue())));
        if(!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_RECALCDUE_DATE, asset.getToolNum());
        }
        return resultPair;
    }

    private ResultAndMessage validateFailedCalibration(AssetRequestDTO asset, GtMaster tool, GtType gtType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        resultPair.isSuccessful = ("T".equals(gtType.getChkOutIfCalFail())) || ("T".equals(tool.getPassFail()));
        if(!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_FAILED_CALIBRATION, asset.getToolNum());
        }
        return resultPair;
    }

    private List<ResultAndMessage> validateCalibrationCheckOut(AssetRequestDTO asset, GtMaster tool, GtType gtType) throws SQLException {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<ResultAndMessage> resultPairs = new ArrayList();
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        Date dCalDate;

        if(!"N".equals(gtType.getCalDueBfCkOut())) {   //CalDue
            dCalDate = tool.getCalDueDate();
            if(!isNull(dCalDate) && dCalDate.before(currentDBDate)) {
                if("P".equals(gtType.getCalDueBfCkOut())) {
                    resultPair.message = String.format(VALIDATE_CALIBRATION, asset.getToolNum(), "Cannot Check Out.");
                } else if("M".equals(gtType.getCalDueBfCkOut())) {
                    resultPair.message = String.format(VALIDATE_CALIBRATION, asset.getToolNum(), "");
                }
                resultPair.isSuccessful = Boolean.FALSE;
                resultPairs.add(resultPair);
            }
        }

        if(!"N".equals(gtType.getPmDueBfCkOut())) {    //PmDue
            StringBuffer bMsg = new StringBuffer();
            String comma = "";
            List<GtPreventMaintenance> pms = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), "", "");

            for(GtPreventMaintenance pm : pms) {
                if(!isNull(pm.getPmDueDate()) && pm.getPmDueDate().before(currentDBDate)) {
                    bMsg.append(comma)
                            .append(pm.getPmType())
                            .append("M".equals(gtType.getPmDueOnCkIn()) && "Interval".equals(pm.getPmType()) ? " = " + pm.getIntervalType() : "");
                    comma = ", ";
                }
            }
            if(!(bMsg.toString().isEmpty())) {
                resultPair = new ResultAndMessage();
                resultPair.isSuccessful = Boolean.FALSE;
                resultPair.message = String.format(VALIDATE_CALIB_CHECK_IN, "PM", asset.getToolNum(), ("P".equals(gtType.getPmDueOnCkIn())) ? "Cannot check out." : "") + " for " + bMsg;
                resultPairs.add(resultPair);
            }
        }
        return resultPairs;
    }

    private List<ResultAndMessage> validateCalibrationCheckIn(AssetRequestDTO asset, GtMaster tool, GtType gtType) throws SQLException {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        ResultAndMessage resultPair;
        List<ResultAndMessage> resultPairs = new ArrayList();

        //CAL_DUE_ON_CK_IN
        if("T".equals(gtType.getCalDueOnCkIn()) && !isNull(tool.getCalDueDate()) && tool.getCalDueDate().before(currentDBDate)) {
            resultPair = new ResultAndMessage();
            resultPair.isSuccessful = Boolean.FALSE;
            resultPair.message = String.format(VALIDATE_CALIB_CHECK_IN, "Calibration", asset.getToolNum(), "");
            resultPairs.add(resultPair);
        }
        //PM_DUE_ON_CK_IN
        if("T".equals(gtType.getPmDueOnCkIn())) {
            StringBuffer bMsg = new StringBuffer();
            String comma = "";
            List<GtPreventMaintenance> pms = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), "", "");
            for(GtPreventMaintenance pm : pms) {
                if(!isNull(pm.getPmDueDate()) && pm.getPmDueDate().before(currentDBDate)) {
                    bMsg.append(comma)
                            .append(pm.getPmType())
                            .append("Interval".equals(pm.getPmType()) ? " = " + pm.getIntervalType() : "");
                    comma = ", ";
                }
            }
            if(!(bMsg.toString().isEmpty())) {
                resultPair = new ResultAndMessage();
                resultPair.isSuccessful = Boolean.FALSE;
                resultPair.message = String.format(VALIDATE_CALIB_CHECK_IN, "PM", asset.getToolNum(), "") + " for " + bMsg;
                resultPairs.add(resultPair);
            }
        }
        return resultPairs;
    }

    private ResultAndMessage validateTestStation(AssetRequestDTO asset, GtType gtType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<GtTstStation> gtTstStations = toolDAO.getGtTstStations(asset.getToolNum(), asset.getBusinessUnit());
        resultPair.isSuccessful = gtTstStations.isEmpty();
        if(!resultPair.isSuccessful) {
            // I thimk we can refactor this portion
            if("M".equals(gtType.getWarnIfToolKitEmployee())) {
                resultPair.message = String.format(VALIDATE_TST_STATION, asset.getToolNum(), "");
            } else if("P".equals(gtType.getWarnIfToolKitEmployee())) {
                //Cannot Check Out or Transfer Out
                resultPair.message = String.format(VALIDATE_TST_STATION, asset.getToolNum(), "Cannot Check Out or Transfer Out.");
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateMaintenanceDetails(AssetRequestDTO asset) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<GtPreventMaintenance> pms = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), "", "Interval");
        resultPair.isSuccessful = pms.isEmpty();
        if(!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_TOOL_MAINT, asset.getToolNum());
        }
        return resultPair;
    }

    public ResultAndMessage validateWorkSupervisor(String loginid, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(loginid, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            AcIds user = validateLoginidReturningAcids(loginid, resultPair);

            resultPair.isSuccessful = (!isNull(user) && "A".equals(user.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work supervisor", loginid);
            }
        }

        return resultPair;

    }

    private AcIds validateLoginidReturningAcids(String loginid, ResultAndMessage resultPair) {
        resultPair.isSuccessful = true;
        String tempLoginid = loginid;

        AcIds loginAlias = businessUnitDAO.getLoginAlias(tempLoginid);
        if(loginAlias != null) {
            tempLoginid = loginAlias.getLoginid();
        }

        AcIds acIds = businessUnitDAO.getAcIds(tempLoginid);
        if(acIds == null) {
            resultPair.isSuccessful = false;
            resultPair.message = "Invalid login id or password";
            logger.debug("Invalid login id or password");
        }

        return acIds;
    }

    private ResultAndMessage validateAssetEmployee(AssetRequestDTO asset, GtType gtType, String toolType) throws Exception {
        ResultAndMessage resultPair = new ResultAndMessage();
        AcIds acIds = null;

        resultPair.isSuccessful = true;

        String providedLoginid = asset.getLoginId();
        String requesting = asset.getRequestingEmployee();

        if(isNullorEmpty(requesting)) {
            requesting = providedLoginid;
        }

        if(gtType == null) {
            throw new Exception("No GT types available for the business unit " + asset.getBusinessUnit() + " and " + "tool type " + toolType);
        } else {
            if(asset.getIsFromHandHeld() == null || asset.getIsFromHandHeld() == false) {
                if("T".equals(gtType.getEmployeeValidateTrans())) {
                    acIds = validateLoginidReturningAcids(requesting, resultPair);

                    if(!resultPair.isSuccessful) {
                        requesting = requesting.substring(3); //GE's employee bar codes may have 3 char appended, so try again.
                        acIds = validateLoginidReturningAcids(requesting, resultPair);
                    }

                    if(!resultPair.isSuccessful) {
                        resultPair.message = VALIDATE_REQUESTING_EMPLOYEE;
                    }
                }

                //if (resultPair.isSuccessful && "T".equals(gtType.getPromptPasswd()) && (!requesting.equalsIgnoreCase(providedLoginid))) {
                if(resultPair.isSuccessful && "T".equals(!requesting.equalsIgnoreCase(providedLoginid))) {
                    String providedPassword = asset.getRequestingPassword();
                    if(isNullorEmpty(providedPassword)) {
                        resultPair.isSuccessful = false;
                        resultPair.message = VALIDATE_PASSWORD_REQUIRED;
                    } else {
                        if(!userService.validate(providedPassword, acIds.getLoginid(), acIds)) {
                            resultPair.isSuccessful = false;
                            resultPair.message = VALIDATE_PASSWORD;
                        }
                    }
                }
            }
        }

        return resultPair;
    }

    public ResultAndMessage validatePartAndMfgPart(String aPartNumber, String mfgPartNumber, String aBusinessUnit) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(aBusinessUnit);

        //Validate part number
        GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, businessUnits);
        resultPair.isSuccessful = (aPartRecord != null && aPartNumber.equals(aPartRecord.getPartNumber()));
        if(!resultPair.isSuccessful) {
            resultPair.message = "PART_NOT_FOUND_IN_DATABASE";
        }

        //Validate MFG part number
        if(resultPair.isSuccessful && !isNullorEmpty(mfgPartNumber)) {
            List<GAltItem> aMfgPartRecord = itemDAO.getAtlItem(aPartNumber, mfgPartNumber, businessUnits);
            resultPair.isSuccessful = !aMfgPartRecord.isEmpty();
            if(!resultPair.isSuccessful) {
                resultPair.message = "MFG_PART_NOT_FOUND_IN_DATABASE";
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateOpStepAndSubInWO(String workOrder, String operation, Long step, Long substep, List<String> buList, ValidationType valType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(valType == ValidationType.Off) {
            resultPair.setIsSuccessful(true);
            return resultPair;
        }

        // get WorkOrder operations
        List<WorkOrderOperationStepDTO> list = workOrderDAO.getWorkOrderOperationsList(workOrder, buList);
        boolean found = false;
        for(WorkOrderOperationStepDTO dto : list) {
            if(operation != null && !operation.equals(dto.getOperationCode())) {
                continue;
            }
            if(step != null) {
                if(dto.getStepOrder() == null) {
                    continue;
                }
                if(step.longValue() != dto.getStepOrder().longValue()) {
                    continue;
                }
            } else {
                if(dto.getStepOrder() != null) {
                    continue;
                }
            }
            if(substep != null) {
                if(dto.getStepOrderSub() == null) {
                    continue;
                }
                if(substep != dto.getStepOrderSub()) {
                    continue;
                }
            } else {
                if(dto.getStepOrder() != null) {
                    continue;
                }
            }
            found = true;
            if(found) {
                break;
            }
        }
        resultPair.setIsSuccessful(found);

        if(valType == ValidationType.Lookup) {
            resultPair.setMessage("OP_STEP_ROUTING_WARN");
        } else {
            resultPair.setMessage("OP_STEP_ROUTING_ERROR");
        }

        return resultPair;
    }
    
    private ResultAndMessage validateShelfLifeExpir(Date shelfLifeExpiration, ValidationType shelfLifeExpirValidationType, Date now) {
        ResultAndMessage shelfLifeExpirValidationResult = new ResultAndMessage();
        Calendar compareDate = Calendar.getInstance();
        compareDate.setTime(now);
        boolean inValid = false;
        if(!isNull(shelfLifeExpiration)){
            inValid = (shelfLifeExpiration.compareTo(compareDate.getTime()) == -1);
        }
        if(!shelfLifeExpirValidationType.equals(ValidationType.Off)) {
            if(inValid && shelfLifeExpirValidationType.equals(ValidationType.Lookup)){
                shelfLifeExpirValidationResult.setMessage("THE_SHELF_LIFE_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE");
                shelfLifeExpirValidationResult.setIsSuccessful(false);
            }
            if(isNull(shelfLifeExpiration) && !shelfLifeExpirValidationType.equals(ValidationType.NullAllow)) {
                shelfLifeExpirValidationResult.setMessage("SHELF_LIFE_EXPIRATION_DATE");
                shelfLifeExpirValidationResult.setIsSuccessful(false);
            }
            if(inValid && (shelfLifeExpirValidationType.equals(ValidationType.Validation) || shelfLifeExpirValidationType.equals(ValidationType.NullAllow))){
                shelfLifeExpirValidationResult.setMessage("SHELF_LIFE_EXPIRATION_DATE");
                shelfLifeExpirValidationResult.setIsSuccessful(false);
            }
        } else {
            shelfLifeExpirValidationResult.setIsSuccessful(true);
        }
        return shelfLifeExpirValidationResult;
    }
    
    private ResultAndMessage validateShelfLifeWipExpir(Date shelfLifeWipExpiration, ValidationType shelfLifeWipExpirValidationType, Date now) {
        ResultAndMessage shelfLifeWipExpirValidationResult = new ResultAndMessage();
        Calendar compareDate = Calendar.getInstance();
        compareDate.setTime(now);
        boolean inValid = false;
        if(!isNull(shelfLifeWipExpiration)){
            inValid = (shelfLifeWipExpiration.compareTo(compareDate.getTime()) == -1);
        }
        if(!shelfLifeWipExpirValidationType.equals(ValidationType.Off)) {
            if(inValid && shelfLifeWipExpirValidationType.equals(ValidationType.Lookup)){
                shelfLifeWipExpirValidationResult.setMessage( "THE_SHELF_LIFE_WIP_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE");
                shelfLifeWipExpirValidationResult.setIsSuccessful(false);
            } else if(inValid) {
                shelfLifeWipExpirValidationResult.setMessage( "SHELF_LIFE_WIP_EXPIRATION_DATE");
                shelfLifeWipExpirValidationResult.setIsSuccessful(false);
            }
            // 40467 - removed validation for self life WIP expiration date if value is null
//            if(isNull(shelfLifeWipExpiration) && !shelfLifeWipExpirValidationType.equals(ValidationType.NullAllow)) {
//                shelfLifeWipExpirValidationResult.setMessage( "SHELF_LIFE_WIP_EXPIRATION_DATE");
//                shelfLifeWipExpirValidationResult.setIsSuccessful(false);
//            }
//            if(inValid && (shelfLifeWipExpirValidationType.equals(ValidationType.Validation) || shelfLifeWipExpirValidationType.equals(ValidationType.NullAllow))){
//                shelfLifeWipExpirValidationResult.setMessage( "SHELF_LIFE_WIP_EXPIRATION_DATE");
//                shelfLifeWipExpirValidationResult.setIsSuccessful(false);
//            }
        } else {
            shelfLifeWipExpirValidationResult.setIsSuccessful(true);
        }
        return shelfLifeWipExpirValidationResult;
    }
    
    private ResultAndMessage validateLotCode(String lotCode, ValidationType snSetUpLotCodeValidationType, String businessUnit, String partNumber) {
        ResultAndMessage lotCodeValidationResult = new ResultAndMessage();

        if(!snSetUpLotCodeValidationType.equals(ValidationType.Off)) {

            if(isNull(lotCode) && !snSetUpLotCodeValidationType.equals(ValidationType.NullAllow)) {
                lotCodeValidationResult.setMessage(String.format(REQUIRED, "Lot Code"));
                lotCodeValidationResult.setIsSuccessful(false);
            } else {
                lotCodeValidationResult = validateTraceableCode(lotCode, snSetUpLotCodeValidationType, businessUnit, partNumber);
//                if (lotCodeValidationResult.isIsSuccessful()) {
//                    lotCodeValidationResult = validateTraceablePart(lotCode, partNumber, snSetUpLotCodeValidationType, businessUnit);
//                }
            }
        } else {
            lotCodeValidationResult.setIsSuccessful(true);
        }
        return lotCodeValidationResult;
    }

    private ResultAndMessage validateTraceableCode(String lotCode, ValidationType snSetUpLotCodeValidationType, String businessUnit, String partNumber) {
        ResultAndMessage traceableCodeValidationResult = new ResultAndMessage();
        boolean isTraceableCodeValid = receivingDAO.validateTraceableCode(lotCode, businessUnit, partNumber);
        if(!isTraceableCodeValid) {
            traceableCodeValidationResult.setIsSuccessful(false);
            switch(snSetUpLotCodeValidationType) {
                case NullAllow:
                case Validation:
                    traceableCodeValidationResult.message = "NOT_VALID_VALUE";
                    break;
                case Lookup:
                    traceableCodeValidationResult.message = "NOT_FOUND";
                    break;
                default:
                    break;
            }
        }
        return traceableCodeValidationResult;
    }

    private ResultAndMessage validateHeatCode(String heatCode, ValidationType snSetUpHeatCodeValidationType, String businessUnit, String partNumber) {
        ResultAndMessage traceableCodeValidationResult = new ResultAndMessage();
        if(!snSetUpHeatCodeValidationType.equals(ValidationType.Off)) {
            if(isNull(heatCode) && !snSetUpHeatCodeValidationType.equals(ValidationType.NullAllow)) {
                traceableCodeValidationResult.setMessage("NOT_VALID_VALUE");
                traceableCodeValidationResult.setIsSuccessful(false);
            } else {
                boolean isTraceableCodeValid = receivingDAO.validateHeatCode(heatCode, businessUnit, partNumber);
                if(!isTraceableCodeValid) {
                    traceableCodeValidationResult.setIsSuccessful(false);
                    switch(snSetUpHeatCodeValidationType) {
                        case NullAllow:
                        case Validation:
                            traceableCodeValidationResult.message = "NOT_VALID_VALUE";
                            break;
                        case Lookup:
                            traceableCodeValidationResult.message = "NOT_FOUND";
                            break;
                        default:
                            break;
                    }
                }
            }
        } else {
            traceableCodeValidationResult.setIsSuccessful(true);
        }
        return traceableCodeValidationResult;
    }

    private ResultAndMessage validateTraceCode(String traceCode, ValidationType snSetUpTraceCodeValidationType, String businessUnit, String partNumber) {
        ResultAndMessage traceableCodeValidationResult = new ResultAndMessage();
        if(!snSetUpTraceCodeValidationType.equals(ValidationType.Off)) {
            if(isNull(traceCode) && !snSetUpTraceCodeValidationType.equals(ValidationType.NullAllow)) {
                traceableCodeValidationResult.setMessage("NOT_VALID_VALUE");
                traceableCodeValidationResult.setIsSuccessful(false);
            } else {
                boolean isTraceableCodeValid = receivingDAO.validateTraceCode(traceCode, businessUnit, partNumber);
                if(!isTraceableCodeValid) {
                    traceableCodeValidationResult.setIsSuccessful(false);
                    switch(snSetUpTraceCodeValidationType) {
                        case NullAllow:
                        case Validation:
                            traceableCodeValidationResult.message = "NOT_VALID_VALUE";
                            break;
                        case Lookup:
                            traceableCodeValidationResult.message = "NOT_FOUND";
                            break;
                        default:
                            break;
                    }
                }
            }
        } else {
            traceableCodeValidationResult.setIsSuccessful(true);
        }
        return traceableCodeValidationResult;
    }

    private ResultAndMessage validateDateCode(String dateCode, ValidationType snSetUpDateCodeValidationType, String businessUnit, String partNumber) {
        ResultAndMessage traceableCodeValidationResult = new ResultAndMessage();
        if(!snSetUpDateCodeValidationType.equals(ValidationType.Off)) {
            if(isNull(dateCode) && !snSetUpDateCodeValidationType.equals(ValidationType.NullAllow)) {
                traceableCodeValidationResult.setMessage("NOT_VALID_VALUE");
                traceableCodeValidationResult.setIsSuccessful(false);
            } else {
                boolean isTraceableCodeValid = receivingDAO.validateDateCode(dateCode, businessUnit, partNumber);
                if(!isTraceableCodeValid) {
                    traceableCodeValidationResult.setIsSuccessful(false);
                    switch(snSetUpDateCodeValidationType) {
                        case NullAllow:
                        case Validation:
                            traceableCodeValidationResult.message = "NOT_VALID_VALUE";
                            break;
                        case Lookup:
                            traceableCodeValidationResult.message = "NOT_FOUND";
                            break;
                        default:
                            break;
                    }
                }
            }
        } else {
            traceableCodeValidationResult.setIsSuccessful(true);
        }
        return traceableCodeValidationResult;
    }

    /**
     * Validates the traceable part and lot information to ensure the
     * combination is valid.
     *
     * @param lotCode
     * @param partNumber
     * @param snSetUpLotCodeValidationType
     * @param businessUnit
     * @return
     */
//    private ResultAndMessage validateTraceablePart(String lotCode, String partNumber, ValidationType snSetUpLotCodeValidationType, String businessUnit) {
//        ResultAndMessage traceablePartValidationResult = new ResultAndMessage();
//        boolean isTraceablePartValid = receivingDAO.validateTraceablePart(lotCode, partNumber, businessUnit);
//        if (!isTraceablePartValid) {
//            traceablePartValidationResult.setIsSuccessful(false);
//            switch (snSetUpLotCodeValidationType) {
//                case Validation:
//                case Lookup:
//                    traceablePartValidationResult.message = String.format(NO_RI_MATCH, "Lot Code", lotCode);
//                break;
//                default:
//                    break;
//            }
//        }
//        return traceablePartValidationResult;
//    }
    /**
     * This method validates the non-blank (Not null and not empty) values
     * provided for the partNumber, and serial number inputs. // * @param
     * partNumber // * @param serialNumber // * @param lotCode // * @param
     * businessUnit // * @param masterBusinessUnit // * @param isValidateLotCode
     *
     * @return
     * @throws java.lang.Exception
     */
    public LowerLevelRowValidationResponseDTO validateLowerLevelRowInputs(
            TraceableConfigurationPickListRequestDTO requestDTO, Map<String, List<Integer>> invalidFieldResultMap,
            Map<String, List<Integer>> notFoundFieldResultMap, Map<Integer, String> notValidSnPnCombination) throws Exception {

        if (StringHelper.areEqual(requestDTO.getLlSupplyType(), "Bulk")) {
            LowerLevelRowValidationResponseDTO responseDTO = new LowerLevelRowValidationResponseDTO();
            responseDTO = new LowerLevelRowValidationResponseDTO();
            responseDTO.setIsValid(true);
            return responseDTO;
        }

        String partNumber = requestDTO.getPartNumber();
        String serialNumber = requestDTO.getSerialNumber();
        String lotCode = requestDTO.getLotCode();
        String traceCode = requestDTO.getTraceCode();
        String dateCode = requestDTO.getDateCode();
        String heatCode = requestDTO.getHeatCode();
        String receiverNumber = requestDTO.getReceiverNumber();
        String workOrder = requestDTO.getWorkOrder();
        String inventoryItemNumber = requestDTO.getInventoryItemNumber();
        boolean isValidatePartNumber = requestDTO.isValidatePartNumber();
        boolean isValidateSerialNumber = requestDTO.isValidateSerialNumber();
        boolean isValidateLotCode = requestDTO.isValidateLotCode();
        boolean isValidateDateCode = requestDTO.isValidateDateCode();
        boolean isValidateTraceCode = requestDTO.isValidateTraceCode();
        boolean isValidateHeatCode = requestDTO.isValidateHeatCode();
        boolean isValidateReceiverNumber = requestDTO.isValidateReceiverNumber();
        boolean isValidateWorkOrder = requestDTO.isValidateWorkOrder();
        String businessUnit = requestDTO.getBusinessUnit();
        String masterBusinessUnit = requestDTO.getMasterBusinessUnit();
        Date shelfLifeExpiration = requestDTO.getShelfLifeExpiration();
        Date shelfLifeWipExpiration = requestDTO.getShelfLifeWipExpiration();
        Date now = dateUtils.getCurrentUTCDate();

        LowerLevelRowValidationResponseDTO responseDTO = null;
        try {
            boolean isPartNumberValid = true;
            boolean isSerialNumberValid = true;
            boolean isLotCodeValid = !isValidateLotCode;
            boolean isHeatCodeValid = !isValidateHeatCode;
            boolean isDateCodeValid = !isValidateDateCode;
            boolean isTraceCodeValid = !isValidateTraceCode;
            boolean isReceiverNumberValid = !isValidateReceiverNumber;
            boolean isWorkOrderValid = !isValidateWorkOrder;
            boolean isInventoryValid = true;
            boolean isShelfLifeExpirValid = true;
            boolean isShelfLifeWipExpirValid = true;

//            boolean hasError = false;

            StringBuilder debugMessage = new StringBuilder(300);
            debugMessage.append("Received the inputs : \n PartNumber = ").append(partNumber);
            debugMessage.append("\n serialNumber = ").append(serialNumber);
            debugMessage.append("\n lotCode = ").append(lotCode);
            debugMessage.append("\n businessUnit = ").append(businessUnit);
            debugMessage.append("\n masterBusinessUnit = ").append(masterBusinessUnit);
            logger.debug(debugMessage.toString());

            List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
            GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);
            GItemMasterExt gItemMasterExt;
            gItemMasterExt = itemDAO.getItemMasterExt(partNumber, businessUnits);
            String traceBySerialNumber = gItemMaster != null ? gItemMaster.getTraceBySerialNumber() : "";
//            String traceByLotCode = gItemMaster != null ? gItemMaster.getTraceByLotCode() : "";

            SnSetupDTO snSetup = snSetUpDAO.getSnSetup(businessUnit);
            ValidationType lotCodeValidationType = ValidationType.fromString(snSetup.getLotCodeValidate());
            ValidationType heatCodeValidationType = ValidationType.fromString(snSetup.getHeatCodeValidate());
            ValidationType dateCodeValidationType = ValidationType.fromString(snSetup.getDateCodeValidate());
            ValidationType traceCodeValidationType = ValidationType.fromString(snSetup.getTraceCodeValidate());
            ValidationType snSetUpPartNumberValidationType = ValidationType.fromString(snSetup.getPnValidate());
            ValidationType receiverNumberValidationType = ValidationType.fromString(snSetup.getReceiverValidate());
            ValidationType workOrderValidationType = ValidationType.fromString(snSetup.getLowerWorkOrderValidate());
            ValidationType inventoryValidationType = ValidationType.fromString(snSetup.getInventoryItemNumberValidate());

            ValidationType shelfLifeExpirValidationType = ValidationType.fromString(snSetup.getShelfLifeExpireValidate());
            ValidationType shelfLifeWipExpirValidationType = ValidationType.fromString(snSetup.getShelfLifeWipExpireValidate());
            
            debugMessage = new StringBuilder(300);
            debugMessage.append(" traceBySerialNumber = ").append(traceBySerialNumber);
//            debugMessage.append("\n traceByLotCode = ").append(traceByLotCode);
            debugMessage.append("\n snSetUpPartNumberValidationType = ").append(snSetUpPartNumberValidationType);
            logger.debug(debugMessage.toString());
            
            if( !isNull(gItemMaster) && !(ValidationType.Off.equals(shelfLifeExpirValidationType)) && "T".equals(gItemMaster.getTraceByShelfLife())){
                ResultAndMessage shelfLifeExpirResultAndMessage = validateShelfLifeExpir(shelfLifeExpiration, shelfLifeExpirValidationType, now);
                isShelfLifeExpirValid =  shelfLifeExpirResultAndMessage.isIsSuccessful();
                if(!isShelfLifeExpirValid){
                    setValueinInvalidAndNotFoundFieldHashMaps(shelfLifeExpirResultAndMessage.getMessage(), invalidFieldResultMap, requestDTO.getId());
                }
            }
            
            if(!(ValidationType.Off.equals(shelfLifeWipExpirValidationType))){
                ResultAndMessage shelfLifeWipExpirResultAndMessage = validateShelfLifeWipExpir(shelfLifeWipExpiration, shelfLifeWipExpirValidationType, now);
                isShelfLifeWipExpirValid =  shelfLifeWipExpirResultAndMessage.isIsSuccessful();
                if(!isShelfLifeWipExpirValid){
                    setValueinInvalidAndNotFoundFieldHashMaps(shelfLifeWipExpirResultAndMessage.getMessage(), invalidFieldResultMap, requestDTO.getId());
                }
            }
            
            if(isValidatePartNumber && !(ValidationType.Off.equals(snSetUpPartNumberValidationType))) {
                ResultAndMessage pnResultAndMessage = validateLLPartNumber(partNumber, businessUnit, snSetUpPartNumberValidationType);
                isPartNumberValid = pnResultAndMessage.isIsSuccessful();
                if(!isPartNumberValid) {
                    if(pnResultAndMessage.getMessage().equals("NOT_VALID_VALUE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("PN", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("PN", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if ( !isNull(gItemMaster) &&  ("T").equals(gItemMasterExt.getTraceByInventoryItemNumber())) {
                ResultAndMessage inResultAndMessage = validateInventoryItemNumber(inventoryItemNumber, businessUnit, inventoryValidationType, partNumber);
                isInventoryValid = inResultAndMessage.isIsSuccessful();
                if(!isInventoryValid) {
                    if(inResultAndMessage.getMessage().equals("ENTER_VALID_VARIABLE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("INVENTORY_ITEM_NUMBER", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("INVENTORY_ITEM_NUMBER", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
                else{
                    TcmInventory inventory = tcmInventoryDAO.getInventoryByItemNumber(inventoryItemNumber, partNumber, businessUnits);
                    if(!isNull(inventory) && !isNull(inventory.getLifeLimitExpDate()) && dateUtils.getTruncateDBDate().after(inventory.getLifeLimitExpDate())){
                        isInventoryValid = false;
                        setValueinInvalidAndNotFoundFieldHashMaps("ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE_TC_LL", invalidFieldResultMap, requestDTO.getId());
                    }
                }
            } else {
                isInventoryValid = true;
            }


            if (!isNull(snSetup) && !(ValidationType.Off.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate())))) {
                if (snSetup.getAllowSuppressExtParts().equals("T") && !isNull(gItemMaster) && gItemMaster.getExternallyManaged().equals("T")) {
                    isSerialNumberValid = true;
                } else {
                    if (isNullorEmpty(serialNumber) && ("F".equals(traceBySerialNumber) || ValidationType.NullAllow.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate())))) {
                        isSerialNumberValid = true;
                    } else if(!isValidateSerialNumber && ValidationType.Lookup.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate()))) {
                        isSerialNumberValid = true;
                    } else if (!isNull(serialNumber) && !serialNumber.isEmpty() && !isNull(partNumber) && !partNumber.isEmpty()) {
                        isSerialNumberValid = snProcDAO.gSerialAssignExists(serialNumber, partNumber, businessUnit, snSetup.getSnUniqueOrSnPn());
                        if (!isSerialNumberValid && snSetup.getUseSnFromRi().equals("T")) {
                            Collection<RiRecord> riRecords = receivingDAO.getPartRevAndRISNFromRiRecord(partNumber, serialNumber, businessUnit);
                            if (riRecords != null && riRecords.size() > 0) {
                                isSerialNumberValid = true;
                            } else {
                                isSerialNumberValid = false;
                            }
                        }
                    } else {
                        isSerialNumberValid = false;
                    }
                    if (!isSerialNumberValid) {
                        if (ValidationType.Validation.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate()))) {
                            setValueinInvalidAndNotFoundFieldHashMaps("SN", invalidFieldResultMap, requestDTO.getId());
                        } else if (ValidationType.Lookup.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate()))) {
                            setValueinInvalidAndNotFoundFieldHashMaps("SN_PN_COMBO", notFoundFieldResultMap, requestDTO.getId());
                        } else {
                            setValueinInvalidAndNotFoundFieldHashMaps("SN", notFoundFieldResultMap, requestDTO.getId());
                        }
                        if (!isNull(serialNumber) && !serialNumber.isEmpty()
                            && !ValidationType.Lookup.equals(ValidationType.fromString(snSetup.getCnfgLSnValidate()))) {
                            notValidSnPnCombination.put(requestDTO.getId(), serialNumber + "/" + partNumber);
                        }
                    }
                }
            }

//            if (serialNumber != null && !serialNumber.isEmpty()) {
//                
//                if(!isSerialNumberValid) {
//                    Collection<RiRecord> riRecords = receivingDAO.getPartRevAndRISNFromRiRecord(partNumber, serialNumber, businessUnit);
//                    if(riRecords != null && riRecords.size() > 0) {
//                        isSerialNumberValid = true;
//                    }
//                }
//            } else if ("T".equals(traceBySerialNumber)) {
//                  isSerialNumberValid = false;
//            }
            if(isValidateLotCode) {
                ResultAndMessage lotCodeResultAndMessage = validateLotCode(lotCode, lotCodeValidationType, businessUnit, partNumber);
                isLotCodeValid = lotCodeResultAndMessage.isIsSuccessful();
                if(!isLotCodeValid) {
                    if(lotCodeResultAndMessage.getMessage().equals("NOT_VALID_VALUE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("LOT_CODE", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("LOT_CODE", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if(isValidateHeatCode) {
                ResultAndMessage heatCodeResultAndMessage = validateHeatCode(heatCode, heatCodeValidationType, businessUnit, partNumber);
                isHeatCodeValid = heatCodeResultAndMessage.isIsSuccessful();
                if(!isHeatCodeValid) {
                    if(heatCodeResultAndMessage.getMessage().equals("NOT_VALID_VALUE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("HEAT_CODE", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("HEAT_CODE", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if(isValidateTraceCode) {
                ResultAndMessage traceCodeResultAndMessage = validateTraceCode(traceCode, traceCodeValidationType, businessUnit, partNumber);
                isTraceCodeValid = traceCodeResultAndMessage.isIsSuccessful();
                if(!isTraceCodeValid) {
                    if(traceCodeResultAndMessage.getMessage().equals("NOT_VALID_VALUE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("TRACE_CODE", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("TRACE_CODE", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if(isValidateDateCode) {
                ResultAndMessage dateCodeResultAndMessage = validateDateCode(dateCode, dateCodeValidationType, businessUnit, partNumber);
                isDateCodeValid = dateCodeResultAndMessage.isIsSuccessful();
                if(!isDateCodeValid) {
                    if(dateCodeResultAndMessage.getMessage().equals("NOT_VALID_VALUE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("DATE_CODE", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("DATE_CODE", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if(isValidateReceiverNumber) {
                ResultAndMessage receiverResultAndMessage = validateReceiver(receiverNumber, businessUnit, receiverNumberValidationType, partNumber);
                isReceiverNumberValid = receiverResultAndMessage.isIsSuccessful();
                if(!isReceiverNumberValid) {
                    if(receiverResultAndMessage.getMessage().equals("ENTER_VALID_VARIABLE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("REC_NUM", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("REC_NUM", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            if(isValidateWorkOrder) {
                ResultAndMessage woResultAndMessage = validateWorkOrder(workOrder, businessUnit, workOrderValidationType, partNumber);
                isWorkOrderValid = woResultAndMessage.isIsSuccessful();
                if(!isWorkOrderValid) {
                    if(woResultAndMessage.getMessage().equals("ENTER_VALID_VARIABLE")) {
                        setValueinInvalidAndNotFoundFieldHashMaps("WO", invalidFieldResultMap, requestDTO.getId());
                    } else {
                        setValueinInvalidAndNotFoundFieldHashMaps("WO", notFoundFieldResultMap, requestDTO.getId());
                    }
                }
            }

            /* String invokeTraceControlFlag = snSetup.getInvokeTraceControl();
             * if((!("P".equals(invokeTraceControlFlag))) &&
             * !("M".equals(invokeTraceControlFlag))) { isPartNumberValid =
             * isSerialNumberValid = isLotCodeValid = true;
            } */
//            StringBuilder warningMessage = new StringBuilder(300);
//            if (!(isPartNumberValid && isSerialNumberValid && isLotCodeValid)) {
//                /* Validation failed for one of the inputs */
//                warningMessage.append("The following lower level record inputs are invalid. Please correct them :");
//                if(!isPartNumberValid) {
//                    warningMessage.append("\n")
//                            .append("Part Number = ")
//                            .append((partNumber != null && !partNumber.isEmpty())? partNumber : "<Needs a user input>");
//                }
//                if(!isSerialNumberValid) {
//                    warningMessage.append("\n")
//                            .append("Serial Number = ")
//                            .append((serialNumber != null && !serialNumber.isEmpty())? serialNumber : "<Needs a user input>");
//                }
//                if(!isLotCodeValid) {
//                    warningMessage.append("\n")
//                            .append("Lot Code = ")
//                            .append((lotCode != null && !lotCode.isEmpty())? lotCode : "<Needs a user input>");
//                }
//            }
            responseDTO = new LowerLevelRowValidationResponseDTO();
            responseDTO.setIsValid(isPartNumberValid && isSerialNumberValid && isHeatCodeValid && isTraceCodeValid 
                    && isLotCodeValid && isDateCodeValid && isWorkOrderValid && isReceiverNumberValid && isShelfLifeExpirValid 
                    && isShelfLifeWipExpirValid && isInventoryValid);
//            responseDTO.setMessage(warningMessage.toString());
            if(invalidFieldResultMap.size() > 0) {
                responseDTO.setInvalidFieldMessage(new ObjectMapper().writeValueAsString(invalidFieldResultMap));
            }
            if(notFoundFieldResultMap.size() > 0) {
                responseDTO.setNotFoundFieldMessage(new ObjectMapper().writeValueAsString(notFoundFieldResultMap));
            }
            if(notValidSnPnCombination.size() > 0) {
                responseDTO.setNotValidSnPnCombination(new ObjectMapper().writeValueAsString(notValidSnPnCombination));
            }

            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            responseDTO.setBusinesUnit(businessUnit);
            if(gItemMaster != null) {
                responseDTO.setTraceBySerialNumber(gItemMaster.getTraceBySerialNumber());
                responseDTO.setTraceByHeatCode(gItemMaster.getTraceByHeatCode());
                responseDTO.setTraceByLotCode(gItemMaster.getTraceByLotCode());
                responseDTO.setPartDesc(gItemMaster.getPartDesc());
                if(gItemMasterExt != null) {
                    responseDTO.setTraceByInventoryItemNumber(gItemMasterExt.getTraceByInventoryItemNumber());
                }
            }

        } catch (Exception ex) {
            logger.error("Exception occured while validating lower level row inputs.", ex);
            throw ex;
        }
        return responseDTO;
    }

    private void setValueinInvalidAndNotFoundFieldHashMaps(String key, Map<String, List<Integer>> invalidOrNotFoundFieldResultMap, Integer rowId) {
        List<Integer> listOfRowId = new ArrayList<>();
        if(invalidOrNotFoundFieldResultMap.containsKey(key)) {
            listOfRowId = invalidOrNotFoundFieldResultMap.get(key);
            listOfRowId.add(rowId);
            invalidOrNotFoundFieldResultMap.put(key, listOfRowId);
        } else {
            listOfRowId.add(rowId);
            invalidOrNotFoundFieldResultMap.put(key, listOfRowId);
        }
    }

    /**
     * This method validates the lower level serial number using the serial
     * number, part number and BU data provided.
     *
     * @param lowerLevelConfigRecord
     * @param businessUnit
     * @param masterBusinessUnit
     * @return an ResultAndMessage Object
     */
    public ResultAndMessage validateLLSerialNumber(
            LowerConfigurationDTO lowerLevelConfigRecord,
            String businessUnit,
            String masterBusinessUnit) {

        String partNumber = lowerLevelConfigRecord.getLlPartNumber();
        String serialNumber = lowerLevelConfigRecord.getLlSerialNumber();

        StringBuilder debugMessage = new StringBuilder(300);
        debugMessage.append("Received the inputs :");
        debugMessage.append("\n businessUnit = ").append(businessUnit);
        debugMessage.append("\n masterBusinessUnit = ").append(masterBusinessUnit);
        debugMessage.append("\n LowerConfigurationDTO = ").append(lowerLevelConfigRecord);
        logger.debug(debugMessage.toString());

        ResultAndMessage resultPair = new ResultAndMessage();

        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(businessUnit);
        ValidationType snSetUpLowerSerialValidationType = ValidationType.fromString(snSetup.getCnfgLSnValidate());
        String SnUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();

        boolean isTraceBySerial = "T".equals(lowerLevelConfigRecord.getTraceBySerialNumber());

        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);
        boolean isLowerPartExternallyManaged = ((gItemMaster != null) && ("T".equals(gItemMaster.getExternallyManaged())));

        if(!(isLowerPartExternallyManaged && "T".equals(snSetup.getAllowSuppressExtParts()))
                && isTraceBySerial || !isNull(serialNumber)) {
            boolean gSerialAssignHasRecords = false;

            if(!snSetUpLowerSerialValidationType.equals(ValidationType.Off) && !(isNull(serialNumber) && (snSetUpLowerSerialValidationType.equals(ValidationType.NullAllow)))) {
                gSerialAssignHasRecords = snProcDAO.gSerialAssignExists(serialNumber, partNumber, businessUnit, SnUniqueOrSnPn);
            }
            if(!gSerialAssignHasRecords) {
                resultPair.setIsSuccessful(false);

                if("F".equals(snSetup.getUseSnFromRi())) {
                    if((snSetUpLowerSerialValidationType.equals(ValidationType.NullAllow) || snSetUpLowerSerialValidationType.equals(ValidationType.Validation))) {
                        if("S".equals(SnUniqueOrSnPn)) {
                            resultPair.setMessage(String.format(REQUIRED, "Serial Number"));
                        } else {
                            resultPair.setMessage(String.format(REQUIRED, "Serial Number / Part Number Combination"));
                        }
                    } else {
                        if(snSetUpLowerSerialValidationType.equals(ValidationType.Lookup)) {
                            if("S".equals(SnUniqueOrSnPn)) {
                                resultPair.setMessage(String.format(NOT_FOUND, "Serial Number", serialNumber));
                            } else {
                                StringBuilder message = new StringBuilder(100);
                                message.append(serialNumber);
                                message.append(" / ");
                                message.append(partNumber);
                                resultPair.setMessage(String.format(NOT_FOUND, "Serial Number / Part Number Combination", message));
                            }
                        }
                    }
                } else {
                    Collection<RiRecord> queryResult = receivingDAO.getPartRevAndRISNFromRiRecord(partNumber, serialNumber, businessUnit);

                    if(queryResult != null && queryResult.isEmpty()) {
                        if((snSetUpLowerSerialValidationType.equals(ValidationType.NullAllow) || snSetUpLowerSerialValidationType.equals(ValidationType.Validation))) {
                            if("S".equals(SnUniqueOrSnPn)) {
                                resultPair.setMessage(String.format(REQUIRED, "Serial Number"));
                            } else {
                                resultPair.setMessage(String.format(REQUIRED, "Serial Number / Part Number Combination"));
                            }
                        } else {
                            if(snSetUpLowerSerialValidationType.equals(ValidationType.Lookup)) {
                                if("S".equals(SnUniqueOrSnPn)) {
                                    resultPair.setMessage(String.format(NOT_FOUND, "Serial Number", serialNumber));
                                } else {
                                    StringBuilder message = new StringBuilder(100);
                                    message.append(serialNumber);
                                    message.append(" / ");
                                    message.append(partNumber);
                                    resultPair.setMessage(String.format(NOT_FOUND, "Serial Number / Part Number Combination", message));
                                }
                            }
                        }
                    } else {
                        resultPair.setIsSuccessful(true);
                    }
                }
            }
        }
        if(!resultPair.isIsSuccessful()) {
            String invokeTraceControlFlag = snSetup.getInvokeTraceControl();
            if(!("P".equals(invokeTraceControlFlag))
                    || ("M".equals(invokeTraceControlFlag))) {
                resultPair.setIsSuccessful(true);
                resultPair.setMessage("");
            }
        }
        return resultPair;
    }

    /**
     * This method populate the lotCode and Heat Code using the serial number,
     * part number and BU data provided. heatCode.
     *
     * @param requestDTO
     * @return
     * @throws java.lang.Exception
     */
    public TraceableConfigurationLotHeatCodeResponseDTO autoPopulateLotAndHeatCode(TraceableConfigurationLotHeatCodeRequestDTO requestDTO) throws Exception {

        String partNumber = requestDTO.getPartNumber();
        String serialNumber = requestDTO.getSerialNumber();
        String lotCodeInReqDTO = requestDTO.getLotCode();
        String heatCodeInReqDTO = requestDTO.getHeatCode();
        String businessUnit = requestDTO.getBusinessUnit();
        String masterBusinessUnit = requestDTO.getMasterBusinessUnit();

        /**
         * Initialize the response object.
         */
        TraceableConfigurationLotHeatCodeResponseDTO responseDTO = new TraceableConfigurationLotHeatCodeResponseDTO();
        responseDTO.setSerialNumber(serialNumber);
        responseDTO.setPartNumber(partNumber);
        responseDTO.setBusinessUnit(businessUnit);
        responseDTO.setMasterBusinessUnit(masterBusinessUnit);

        /**
         * Validate the part and serial numbers first
         */
//        LowerLevelRowValidationResponseDTO validationResponse = validateLowerLevelRowInputs(
//                partNumber, serialNumber, lotCodeInReqDTO, businessUnit, masterBusinessUnit, false);
//        if (validationResponse.isIsValid()) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);

        assert (gItemMaster != null) : "ItemMaster cannot be null since the validation of lower level inputs have passed";
        logger.debug("GItemMaster information is :" + gItemMaster);

        boolean isTracedByLotCode = ((("T".equals(gItemMaster.getTraceByLotCode()))));
        boolean isTracedByHeatCode = ((("T".equals(gItemMaster.getTraceByHeatCode()))));
        ReceiverQueryResponseDTO mostRecentlyCompletedReceipt = null;

        String informationMessage = "";

        /**
         * Only attempt to auto-populate heat code if the item master has the
         * trace by heat code flag turned ON and the heat code in the request
         * object is NULL.
         */
        if(isTracedByHeatCode && isNullorEmpty(heatCodeInReqDTO)) {

            autoPopulateHeatCodeInformationInResponseDTO(partNumber, serialNumber, businessUnit, mostRecentlyCompletedReceipt, responseDTO);
            if(responseDTO.getHeatCode() == null) {
                informationMessage = "Unable to find the heat code information for the provided part number and serial number combination.";
            }
        }

        /**
         * Only attempt to auto-populate lot code if the item master has the
         * trace by lot code flag turned ON and the request object does not have
         * lot code populated.
         */
        if(isTracedByLotCode && isNullorEmpty(lotCodeInReqDTO)) {

            ResultAndMessage resultAndMessage = autoPopulateLotCodeInformationInResponseDTO(
                    partNumber, serialNumber, businessUnit,
                    ((("T".equals(gItemMaster.getItemBuy())))),
                    ((("T".equals(gItemMaster.getItemMake())))),
                    mostRecentlyCompletedReceipt, responseDTO);
            if(!resultAndMessage.isSuccessful) {
                informationMessage += resultAndMessage.getMessage();
            }
        }

        if(informationMessage.length() > 0) {
            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            responseDTO.setMessage(informationMessage);
        }

        return responseDTO;
    }

    /**
     * This method populate the Heat Code using the serial number, part number
     * and BU data provided
     *
     * @param partNumber
     * @param serialNumber
     * @param businessUnit
     * @param mostRecentlyCompletedReceipt
     * @param responseDTO
     */
    private void autoPopulateHeatCodeInformationInResponseDTO(
            String partNumber,
            String serialNumber,
            String businessUnit,
            ReceiverQueryResponseDTO mostRecentlyCompletedReceipt,
            TraceableConfigurationLotHeatCodeResponseDTO responseDTO) {

        SnTransCurr snTransCurrRecord = snProcDAO.getSnTranCurrRecord(partNumber, serialNumber, businessUnit);
        if(snTransCurrRecord != null && snTransCurrRecord.getHeatCode() != null) {
            responseDTO.setHeatCode(snTransCurrRecord.getHeatCode());
        } else {
            if(mostRecentlyCompletedReceipt == null) {
                mostRecentlyCompletedReceipt = receivingDAO.getMostRecentlyCompletedReceiptInformation(partNumber, serialNumber, businessUnit);
            }
            if(mostRecentlyCompletedReceipt != null && mostRecentlyCompletedReceipt.getHeatCode() != null) {
                responseDTO.setHeatCode(mostRecentlyCompletedReceipt.getHeatCode());
            }
        }

    }

    /**
     * This method populate the lotCode using the serial number, part number and
     * BU data provided
     *
     * @param partNumber
     * @param serialNumber
     * @param businessUnit
     * @param isPurchasedPart
     * @param isManufacturedPart
     * @param mostRecentlyCompletedReceipt
     * @param responseDTO
     * @return
     */
    private ResultAndMessage autoPopulateLotCodeInformationInResponseDTO(
            String partNumber,
            String serialNumber,
            String businessUnit,
            boolean isPurchasedPart,
            boolean isManufacturedPart,
            ReceiverQueryResponseDTO mostRecentlyCompletedReceipt,
            TraceableConfigurationLotHeatCodeResponseDTO responseDTO) {

        ResultAndMessage resultAndMessage = new ResultAndMessage();

        List<String> gWorkOrderRecords = null;
        List<String> lotCodes = new ArrayList<>();

        responseDTO.setIsManufacturePart(isManufacturedPart);
        responseDTO.setIsPurchasePart(isPurchasedPart);

        /**
         * Handles the case when it is a purchased part and also when both the
         * manufactured and purchased part flags are OFF
         */
        if(isPurchasedPart || (!isManufacturedPart)) {
            if(mostRecentlyCompletedReceipt == null) {
                mostRecentlyCompletedReceipt = receivingDAO.getMostRecentlyCompletedReceiptInformation(partNumber, serialNumber, businessUnit);
            }
            if(mostRecentlyCompletedReceipt != null) {
                lotCodes.add(mostRecentlyCompletedReceipt.getReceiverNumber());
            }
        }

        /**
         * Handles the case when it is a manufactured part and also when both
         * the manufactured and purchased part flags are OFF
         */
        if(isManufacturedPart || (!isPurchasedPart)) {

            List<GSerialAssign> gSerialAssignRecords = snProcDAO.getGSerialAssignRecordsForPartSerialAndBUCombination(partNumber, serialNumber, businessUnit);

            if(gSerialAssignRecords != null && !gSerialAssignRecords.isEmpty()) {
                List<String> workOrderListFromGSerialAssign = new ArrayList<>();
                for(GSerialAssign gSerialAssignRec : gSerialAssignRecords) {
                    workOrderListFromGSerialAssign.add(gSerialAssignRec.getWorkOrder());
                }

                gWorkOrderRecords = workOrderDAO.getFilteredWorkOrderRecordsForManufacturedPart(workOrderListFromGSerialAssign, businessUnit);
                if(gWorkOrderRecords != null && gWorkOrderRecords.size() == 1) {
                    lotCodes.add(gWorkOrderRecords.get(0));
                }
            }
        }
        if(lotCodes.isEmpty()) {
            resultAndMessage.setIsSuccessful(false);
            if(gWorkOrderRecords != null && gWorkOrderRecords.size() > 1) {

                resultAndMessage.setMessage("There are more than one work orders for the given manufactured part and serial number combination. The work order numbers are : "
                        + gWorkOrderRecords.toString() + ".");
            } else {
                resultAndMessage.setMessage("Unable to find the lot code information for the provided part number and serial number combination.");
            }
        } else {
            responseDTO.setLotCode(lotCodes);
        }
        return resultAndMessage;

    }

    public PersonnelIdRecordResponseDTO validatePersonnelId(PersonnelIdFindFormRequestDTO request) {
        PersonnelIdRecordResponseDTO response = new PersonnelIdRecordResponseDTO();
        List<String> businessUnitsWithMBU = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        PersonnelIdFindFormResponseListDTO responseList = tmPersonnelDAO.getTmPersonnelRecordList(
                businessUnitsWithMBU, null, null, request.getPersonnelId(), null, null, null, null, null, null, null, null, null);
        if(isNull(responseList) || isNull(responseList.getPersonnelIdList()) || responseList.getPersonnelIdList().isEmpty()) {
            response.setMessage("PLEASE_ENTER_A_VALID_PERSONNEL_ID");
        } else if(responseList.getPersonnelIdList().size() > 0) {
            response.setPersonnelMasterRecord(responseList.getPersonnelIdList().get(0));
        }
        return response;
    }

    public ResultAndMessage validateStockRoom(String value, String businessUnit, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtStockRoom aRecord;
            aRecord = gtStockRoomDao.getStockRoom(value, "A", businessUnit, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getStockRoom()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Stock Room", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateStockRoomLocation(String stockRoomLocation, String stockRoom, String gtype, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidate(stockRoomLocation, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtLocation aRecord;
            aRecord = gtLocationDao.getStockRoomLocation(stockRoomLocation, gtype, stockRoom, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && stockRoomLocation.equals(aRecord.getLocation()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Stock Room Location", stockRoomLocation);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateLocationCode(String locateCode, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidateWithLookupFieldBlankAllowed(locateCode, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GLocationCodes aRecord = gLocationCodeDAO.getLocationCode(locateCode, aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && locateCode.equals(aRecord.getLocateCode()) && "A".equals(aRecord.getRStatus()) && "T".equals(aRecord.getAppliesToTm()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Location Code", locateCode);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateCategoryCode(String value,  List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtCategory aRecord;
            aRecord = gtCategoryDao.getAssetCategory(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getCategory()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Category Code", value);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateFedSupplyClass(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtFedSupplyClass aRecord;
            aRecord = gtFedSupplyClassDao.getFederalSupplyClassification(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getFedSupplyClass()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Federal Supply Classification", value);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateFedSupplyCode(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtFedSupplyCode aRecord;
            aRecord = gtFedSupplyCodeDao.getFederalSupplyCode(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getFedSupplyCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Federal Supply Code", value);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateToolClass(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtToolClass aRecord;
            aRecord = gtToolClassDao.getAssetClassification(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getToolClass()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Asset Classification", value);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateToolFamily(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtToolFamily aRecord;
            aRecord = gtToolFamilyDao.getGtToolFamily(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getToolFamily()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Asset Family", value);
            }
        }
        return resultPair;
    }
    
    public ResultAndMessage validateProcedure(String value, List<String> aBusinessUnits, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtCommCode aRecord;
            aRecord = gtCommCodeDao.getProcedureCode(value, "A", aBusinessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getCommRefNum()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Federal Supply Classification", value);
            }
        }
        return resultPair;
    }
        
    public ResultAndMessage validateGLocationCode(String locateCode, String abusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(abusinessUnit);
        if(commonValidate(locateCode, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GLocationCodes aRecord = gLocationCodeDAO.getLocationCode(locateCode, businessUnitList);
            resultPair.isSuccessful = (!isNull(aRecord) && locateCode.equals(aRecord.getLocateCode()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Location Code", locateCode);
            }
        }
        return resultPair;
    }
    
    public boolean validateAssetNumberForCheckOut(String toolNum, String requestingEmp, String businessUnit, List<String> buList, GtType gtType, Set<String> addedByTstStation, List<GtCheckoutPreventValidInfo> listOfFailedTools, ASSET_TRANSACTION_TYPE trasnactionType, Date currentDate){
        boolean isToolValid = true;
        GtCheckoutPreventValidInfo failedToolInfo = null;
        
        GtMaster gtMaster = toolDAO.getToolNumber(toolNum, businessUnit);
        if(isNull(gtMaster)){
            isToolValid = false;
            failedToolInfo = new GtCheckoutPreventValidInfo();
            failedToolInfo.setToolNum(toolNum);
            failedToolInfo.setFailureType("P");
            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
            failedToolInfo.setFailureInfo("TOOL_DOES_NOT_EXIST");
            listOfFailedTools.add(failedToolInfo);
            return isToolValid;
        }
        
        isToolValid = this.validCalibratonDueDate(gtMaster, gtType, trasnactionType, currentDate, buList, listOfFailedTools) && isToolValid;
        
        isToolValid = this.validCalibratonInspStatus(gtMaster, gtType, trasnactionType, listOfFailedTools) && isToolValid;
        
        isToolValid = this.validSkillLevel(gtMaster, requestingEmp, listOfFailedTools) && isToolValid;
        
        isToolValid = this.validPreventTransactionCheckOut(gtMaster, listOfFailedTools) && isToolValid;

        if (!addedByTstStation.contains(toolNum)) {
            isToolValid = this.validAssetTestStation(gtMaster, gtType, trasnactionType, listOfFailedTools) && isToolValid;
        }
        
        //IisToolValid = this.validPartialTestStationCheck(gtMaster, gtType, listOfFailedTools) && isToolValid;
        
        isToolValid = !this.isDisplayMessageOnDateNextDueRecal(gtMaster, gtType, trasnactionType, listOfFailedTools, buList, currentDate) && isToolValid;
        
        return isToolValid;
           
    }
    
    private boolean isDisplayMessageOnDateNextDueRecal(GtMaster gtMaster, GtType gtType, ASSET_TRANSACTION_TYPE transactionType, List<GtCheckoutPreventValidInfo> listOfFailedTools, List<String> businessUnits, Date currentDate){
        boolean isDisplayMessage = false;
        boolean reCalcCalibDueDateFromGtMaster = "T".equals(gtMaster.getRecalcCalDue());
        GtStatus gtStatusCode= null;
        String statusCode = "";
        if(reCalcCalibDueDateFromGtMaster && "T".equals(gtType.getCalDueOnRecalcStatus())){
            switch(transactionType){
                case CHECK_OUT_EMPLOYEE:
                    gtStatusCode = gageAndToolService.getAssetStatus("OE", "A", businessUnits);
                    isDisplayMessage = "T".equals(gtStatusCode.getRecalcCalDueChkOutEmp());
                    statusCode = "OE";
                    break;
                case CHECK_OUT_SUUPLIER:
                    gtStatusCode = gageAndToolService.getAssetStatus("OS", "A", businessUnits);
                    isDisplayMessage = "T".equals(gtStatusCode.getRecalcCalDueChkOutSup());
                    statusCode = "OS";
                    break;
                case CHECK_OUT_TRANSFER:
                    gtStatusCode = gageAndToolService.getAssetStatus("TO", "A", businessUnits);
                    isDisplayMessage = "T".equals(gtStatusCode.getRecalcCalDueTransOut());
                    statusCode = "TO";
                    break;
                case CHECK_OUT_CUSTOMER:
                    isDisplayMessage = false;
                    break;
                default:
                    break;
            }
            
            if(isDisplayMessage){
                GtCheckoutPreventValidInfo failedToolInfo =  new GtCheckoutPreventValidInfo();
                failedToolInfo.setToolNum(gtMaster.getToolNum());
                failedToolInfo.setFailureType("M");
                failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                failedToolInfo.setAssetStatus(statusCode);
                failedToolInfo.setCalibDueDate(gtMaster.getCalDueDate());
                failedToolInfo.setNewCalibDueDate(gageAndToolService.reCalculateCalibDueDate(currentDate, gtMaster));
                failedToolInfo.setFailureInfo("NEXT_DUE_DATE_RECALCULATED_MESSAGE");
                listOfFailedTools.add(failedToolInfo);
            }
        }

        return isDisplayMessage;
        
    }
    
    private boolean validCalibratonDueDate(GtMaster gtMaster, GtType gtType, ASSET_TRANSACTION_TYPE trasnactionType, Date currentDate, List<String> buList , List<GtCheckoutPreventValidInfo> listOfFailedTools){
        boolean isValid = true;
        boolean performCalibvalidation = false;
        boolean performPmvalidation = false;
        String validClibType= "";
        String validPmType = ""; 
        
        switch(trasnactionType){
            case CHECK_OUT_EMPLOYEE:
                performCalibvalidation = "M".equals(gtType.getCalDueBfCkOut()) || "P".equals(gtType.getCalDueBfCkOut());
                performPmvalidation = "M".equals(gtType.getPmDueBfCkOut()) || "P".equals(gtType.getPmDueBfCkOut());
                validClibType = gtType.getCalDueBfCkOut();
                validPmType = gtType.getPmDueBfCkOut();
                // For Calib
                if(performCalibvalidation && gtMaster.getCalDueDate() != null) {
                    GtStatus gtStatusCode = new GtStatus();
                    if (gtMaster.getGtStatusCode() != null) {
                        gtStatusCode = gageAndToolService.getAssetStatus(gtMaster.getGtStatusCode(), "A", buList);
                    }
                    if (gtStatusCode.getRecalcCalDueChkOutEmp() != null && "T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueChkOutEmp())) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? DateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        if (currentDate.after(newCalDueDate)) {
                            GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                            failedToolInfo.setToolNum(gtMaster.getToolNum());
                            failedToolInfo.setFailureType(validClibType);
                            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                            failedToolInfo.setCalibDueDate(newCalDueDate);
                            failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                            listOfFailedTools.add(failedToolInfo);
                            isValid = false;
                        }
                    } else if (currentDate.after(gtMaster.getCalDueDate())) {
                        GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                        failedToolInfo.setToolNum(gtMaster.getToolNum());
                        failedToolInfo.setFailureType(validClibType);
                        failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                        failedToolInfo.setCalibDueDate(gtMaster.getCalDueDate());
                        failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                        listOfFailedTools.add(failedToolInfo);
                        isValid = false;
                    }
                }
                break;
            case CHECK_OUT_SUUPLIER:
                performCalibvalidation = "M".equals(gtType.getChkOutVCaldue()) || "P".equals(gtType.getChkOutVCaldue());
                performPmvalidation = "M".equals(gtType.getChkOutVPmdue()) || "P".equals(gtType.getChkOutVPmdue());
                validClibType = gtType.getChkOutVCaldue();
                validPmType = gtType.getChkOutVPmdue();
                // For Calib
                if(performCalibvalidation && gtMaster.getCalDueDate() != null) {
                    GtStatus gtStatusCode = new GtStatus();
                    if (gtMaster.getGtStatusCode() != null) {
                        gtStatusCode = gageAndToolService.getAssetStatus(gtMaster.getGtStatusCode(), "A", buList);
                    }
                    if (gtStatusCode.getRecalcCalDueChkOutSup() != null && "T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueChkOutSup())) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? DateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        if (currentDate.after(newCalDueDate)) {
                            GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                            failedToolInfo.setToolNum(gtMaster.getToolNum());
                            failedToolInfo.setFailureType(validClibType);
                            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                            failedToolInfo.setCalibDueDate(newCalDueDate);
                            failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                            listOfFailedTools.add(failedToolInfo);
                            isValid = false;
                        }
                    } else if (currentDate.after(gtMaster.getCalDueDate())) {
                        GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                        failedToolInfo.setToolNum(gtMaster.getToolNum());
                        failedToolInfo.setFailureType(validClibType);
                        failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                        failedToolInfo.setCalibDueDate(gtMaster.getCalDueDate());
                        failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                        listOfFailedTools.add(failedToolInfo);
                        isValid = false;
                    }
                }
                break;
            case CHECK_OUT_TRANSFER:
                performCalibvalidation = "M".equals(gtType.getTransOutCaldue()) || "P".equals(gtType.getTransOutCaldue());
                performPmvalidation = "M".equals(gtType.getTransOutPmdue()) || "P".equals(gtType.getTransOutPmdue());
                validClibType = gtType.getTransOutCaldue();
                validPmType = gtType.getTransOutPmdue();
                // For Calib
                if(performCalibvalidation && gtMaster.getCalDueDate() != null) {
                    GtStatus gtStatusCode = new GtStatus();
                    if (gtMaster.getGtStatusCode() != null) {
                        gtStatusCode = gageAndToolService.getAssetStatus(gtMaster.getGtStatusCode(), "A", buList);
                    }
                    if (gtStatusCode.getRecalcCalDueTransOut() != null && "T".equals(gtMaster.getRecalcCalDue()) && "T".equals(gtStatusCode.getRecalcCalDueTransOut())) {
                        Long numberOfDays = gtMaster.getRecalcCalStatusDate() != null ? DateUtils.differenceInDays(gtMaster.getRecalcCalStatusDate(),currentDate) : 0;
                        int numOfDays = numberOfDays.intValue();
                        Date newCalDueDate = numOfDays > 0 ? DateUtils.addDays(gtMaster.getCalDueDate(),numOfDays) : gtMaster.getCalDueDate();
                        if (currentDate.after(newCalDueDate)) {
                            GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                            failedToolInfo.setToolNum(gtMaster.getToolNum());
                            failedToolInfo.setFailureType(validClibType);
                            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                            failedToolInfo.setCalibDueDate(newCalDueDate);
                            failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                            listOfFailedTools.add(failedToolInfo);
                            isValid = false;
                        }
                    } else if (currentDate.after(gtMaster.getCalDueDate())) {
                        GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                        failedToolInfo.setToolNum(gtMaster.getToolNum());
                        failedToolInfo.setFailureType(validClibType);
                        failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                        failedToolInfo.setCalibDueDate(gtMaster.getCalDueDate());
                        failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                        listOfFailedTools.add(failedToolInfo);
                        isValid = false;
                    }
                }
                break;
            case CHECK_OUT_CUSTOMER:
                performCalibvalidation = "M".equals(gtType.getChkOutCustomerCalDue()) || "P".equals(gtType.getChkOutCustomerCalDue());
                performPmvalidation = "M".equals(gtType.getChkOutCustomerPmDue()) || "P".equals(gtType.getChkOutCustomerPmDue());
                validClibType = gtType.getChkOutCustomerCalDue();
                validPmType = gtType.getChkOutCustomerPmDue();
                // For Calib
                if(performCalibvalidation && gtMaster.getCalDueDate() != null && currentDate.after(gtMaster.getCalDueDate())){
                    GtCheckoutPreventValidInfo failedToolInfo =  new GtCheckoutPreventValidInfo();
                    failedToolInfo.setToolNum(gtMaster.getToolNum());
                    failedToolInfo.setFailureType(validClibType);
                    failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                    failedToolInfo.setCalibDueDate(gtMaster.getCalDueDate());
                    failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                    listOfFailedTools.add(failedToolInfo);
                    isValid = false;
                }

                break;
            default:
                break;
        }
            
        // For PM
        if(performPmvalidation && (isValid || (!isValid && "M".equals(validClibType))) ){
            GtPreventMaintenanceRequestDTO pmMaintReq = new GtPreventMaintenanceRequestDTO();
            pmMaintReq.setToolNum(gtMaster.getToolNum());
            List<GtPreventMaintenance> gtPreventMaintenance = gtPreventMaintenanceDAO.getGtPreventMaintenance(buList, pmMaintReq);
            if(!isNull(gtPreventMaintenance) && !gtPreventMaintenance.isEmpty()){
                List<GtPreventMaintenance> invalidcalDueList = gtPreventMaintenance.stream().filter(pmRec -> !isNull(pmRec.getPmDueDate()) && currentDate.after(pmRec.getPmDueDate())).collect(Collectors.toList());
                if(!isNull(invalidcalDueList) && !invalidcalDueList.isEmpty()){
                    GtCheckoutPreventValidInfo failedToolInfo =  new GtCheckoutPreventValidInfo();
                    failedToolInfo.setToolNum(gtMaster.getToolNum());
                    failedToolInfo.setFailureType(validPmType);
                    failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                    failedToolInfo.setPmDueDate(invalidcalDueList.get(0).getPmDueDate());
                    failedToolInfo.setFailureInfo("CALIB_DUE_DATE_IS_PASS");
                    listOfFailedTools.add(failedToolInfo);
                    isValid = false;
                }
            }
        }
        
        return isValid;
    }
    
    private boolean validCalibratonInspStatus(GtMaster gtMaster, GtType gtType, ASSET_TRANSACTION_TYPE trasnactionType, List<GtCheckoutPreventValidInfo> listOfFailedTools){
        boolean isValid = true;
        String clibStatusValidType= "T";
        
        switch(trasnactionType){
            case CHECK_OUT_EMPLOYEE:
                clibStatusValidType = gtType.getChkOutIfCalFail();
                break;
            case CHECK_OUT_SUUPLIER:
                clibStatusValidType = gtType.getChkOutVIfCalFail();
                break;
            case CHECK_OUT_TRANSFER:
                clibStatusValidType = gtType.getTransOutIfCalFail();
                break;
            case CHECK_OUT_CUSTOMER:
                clibStatusValidType = gtType.getChkOutCustIfCalFail();
                break;
            default:
                break;
        }
        
        if("F".equals(clibStatusValidType) && "F".equals(gtMaster.getPassFail())){
            GtCheckoutPreventValidInfo failedToolInfo =  new GtCheckoutPreventValidInfo();
            failedToolInfo.setToolNum(gtMaster.getToolNum());
            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
            failedToolInfo.setFailureType("P");
            failedToolInfo.setFailureInfo("FAILED_CALIB_INSP_STATUS");
            listOfFailedTools.add(failedToolInfo);
            isValid = false;
        }
        
        return isValid;
    }
    
    private boolean validSkillLevel(GtMaster gtMaster, String reqEmp, List<GtCheckoutPreventValidInfo> listOfFailedTools ){
        String response = "";
        if(!isNullorEmpty(reqEmp)){
            response = validateSkillLevel(
                        userDAO.getGSkillsToEmpList(reqEmp,
                                gtMaster.getBusinessUnit()),
                        gtMaster.getSkillLevel());

            if(!response.isEmpty()){
                GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                failedToolInfo.setToolNum(gtMaster.getToolNum());
                failedToolInfo.setFailureType("P");
                failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                failedToolInfo.setFailureInfo("DOES_NOT_HAVE_SKILL");
                failedToolInfo.setSkillLevel(response);
                listOfFailedTools.add(failedToolInfo);
            }
        }
        
       return response.isEmpty();
    }
    
    private boolean validPreventTransactionCheckOut(GtMaster gtMaster , List<GtCheckoutPreventValidInfo> listOfFailedTools){
        Boolean preventCheckout = toolDAO.getPreventTransCheckOut(gtMaster.getToolNum(), gtMaster.getGtype(), gtMaster.getStockRoom(), gtMaster.getBusinessUnit());
        if(!isNull(preventCheckout) && preventCheckout){
            GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
            failedToolInfo.setToolNum(gtMaster.getToolNum());
            failedToolInfo.setFailureType("P");
            failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
            failedToolInfo.setAssetStatus(gtMaster.getGtStatusCode());
            failedToolInfo.setFailureInfo("TOOL_STATUS_PREVENT_CHECK_OUT");
            listOfFailedTools.add(failedToolInfo);
            return false;
        }
        return true;
    }
    
    private boolean validAssetTestStation(GtMaster gtMaster, GtType gtType, ASSET_TRANSACTION_TYPE trasnactionType, List<GtCheckoutPreventValidInfo> listOfFailedTools){
        GtTstStation gtTstStation = toolDAO.getGtTstStationRec(gtMaster.getToolNum(), gtMaster.getBusinessUnit());
        if(!isNull(gtTstStation)){
            GtMaster gtMasterParent = toolDAO.getToolNumber(gtTstStation.getToolNum(), gtTstStation.getBusinessUnit());
            if("T".equals(gtMasterParent.getUseAsTstStation())){
                String testStationCheckOutValidType = "";

                switch(trasnactionType){
                    case CHECK_OUT_EMPLOYEE:
                       testStationCheckOutValidType = gtType.getWarnIfToolKitEmployee();
                       break;
                    case CHECK_OUT_SUUPLIER:
                       testStationCheckOutValidType = gtType.getWarnIfToolKitSupplier();
                       break;
                    case CHECK_OUT_TRANSFER:
                       testStationCheckOutValidType = gtType.getWarnIfToolKitTransfer();
                       break;
                    case CHECK_OUT_CUSTOMER:
                       testStationCheckOutValidType = gtType.getWarnIfToolKitCustomer();
                       break;
                   default:
                       break;
                }
                
                String failureType = "";
                if("M".equals(testStationCheckOutValidType)){
                    failureType = "M";
                }
                else if("P".equals(testStationCheckOutValidType)){
                    failureType = "P";
                }
                if(!failureType.isEmpty()){
                    GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
                    failedToolInfo.setToolNum(gtMaster.getToolNum());
                    failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
                    failedToolInfo.setSubToolNum(gtMasterParent.getToolNum());
                    failedToolInfo.setFailureType(failureType);
                    failedToolInfo.setSubToolNumDesc(gtMasterParent.getToolNumDesc());
                    failedToolInfo.setFailureInfo("PART_OF_TEST_STATION");
                    listOfFailedTools.add(failedToolInfo);
                    return false;
                }
            }
        }
        
        return true;
    }
    
//    private boolean validPartialTestStationCheck(GtMaster gtMaster, GtType gtType, List<GtCheckoutPreventValidInfo> listOfFailedTools){
//        boolean validPartialTrans = true;
//        if("T".equals(gtMaster.getUseAsTstStation()) && ("M".equals(gtType.getAlwPartialTstStationTrans()) || "P".equals(gtType.getAlwPartialTstStationTrans()))){
//           List<GtTstStation> getGtTstStations = toolDAO.getGtTstStations(gtMaster.getToolNum(), gtMaster.getBusinessUnit());
//           if(!isNull(getGtTstStations) && !getGtTstStations.isEmpty()){
//               HashSet<String> statusSet = new HashSet<>();
//               HashMap<String, GtMaster> subToolmap = new HashMap<>();
//               for(GtTstStation tstStation: getGtTstStations){
//                   GtMaster subToolGtMaster = toolDAO.getToolNumber(tstStation.getSubToolNum(), tstStation.getBusinessUnit());
//                   statusSet.add(subToolGtMaster.getGtStatusCode());
//                   subToolmap.put(tstStation.getSubToolNum(), subToolGtMaster);
//               }
//               if(statusSet.size() > 1){
//                   validPartialTrans = false;
//                   for(GtTstStation tstStation: getGtTstStations){
//                        GtCheckoutPreventValidInfo failedToolInfo = new GtCheckoutPreventValidInfo();
//                        failedToolInfo.setToolNum(gtMaster.getToolNum());
//                        failedToolInfo.setAssetStatus(gtMaster.getGtStatusCode());
//                        failedToolInfo.setFailureType(gtType.getAlwPartialTstStationTrans());
//                        failedToolInfo.setToolDesc(gtMaster.getToolNumDesc());
//                        failedToolInfo.setSubToolNum(tstStation.getSubToolNum());
//                        failedToolInfo.setSubToolNumDesc(subToolmap.get(tstStation.getSubToolNum()).getToolNumDesc());
//                        failedToolInfo.setSubToolStatus(subToolmap.get(tstStation.getSubToolNum()).getGtStatusCode());
//                        failedToolInfo.setFailureInfo("SUB_TOOLS_NOT_AT_SAME_STATUS");
//                        listOfFailedTools.add(failedToolInfo);
//                   }
//                   return validPartialTrans;
//               }
//           }
//        }
//        return validPartialTrans;
//    }

    public ResultAndMessage validateDeptNumber(String aDeptNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aDeptNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
           // List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GDepartments aRecord = gDepartmentsDAO.checkGDepartNumber(aDeptNumber, aBusinessUnit);
            resultPair.isSuccessful = (!isNull(aRecord) && aDeptNumber.equals(aRecord.getDeptNumber()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "department number", aDeptNumber);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateJobCode(String aJobCode, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aJobCode, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmJobCode aRecord = tmCodeMaintDAO.getJobTypeCode(aJobCode, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aJobCode.equals(aRecord.getJobCode()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "job code", aJobCode);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validatePersonnelType(String aPersonnelType, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aPersonnelType, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmPersonnelType aRecord = tmCodeMaintDAO.getPersonnelType(aPersonnelType, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aPersonnelType.equals(aRecord.getPersonnelType()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "personnel type", aPersonnelType);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validatePersonnelId(String aPersonnelId, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aPersonnelId, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            resultPair.isSuccessful = tmPersonnelDAO.validPersonnelID(aPersonnelId);
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType,
                        "Personnel Id",
                        aPersonnelId);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validatePersonnelClass(String aPersonnelClass, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aPersonnelClass, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmPersonnelClass aRecord = tmCodeMaintDAO.getPersonnelClass(aPersonnelClass, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aPersonnelClass.equals(aRecord.getPersonnelClass()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "personnel class", aPersonnelClass);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateTrainingType(String aTrainingType, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aTrainingType, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmTrainingType aRecord = tmCodeMaintDAO.getTrainingType(aTrainingType, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aTrainingType.equals(aRecord.getTrainingType()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "training type", aTrainingType);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateWorkShift(String aWorkShift, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aWorkShift, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmWorkShift aRecord = accessControlDAO.getTmWorkShift(aWorkShift, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aWorkShift.equals(aRecord.getWorkShift()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work shift", aWorkShift);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateTrainingMethod(String aTrainingMethod, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aTrainingMethod, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmTrainingMethod aRecord = tmCodeMaintDAO.getTrainingMethod(aTrainingMethod, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aTrainingMethod.equals(aRecord.getTrainingMethod()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "training method", aTrainingMethod);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateRoomSetup(String aRoomSetup, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aRoomSetup, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmRoomSetup aRecord = tmCodeMaintDAO.getRoomSetup(aRoomSetup, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aRoomSetup.equals(aRecord.getRoomSetup()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "room setup", aRoomSetup);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateSurveyFreq(String aSurveyFollowUp, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aSurveyFollowUp, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            TmSurveyFreq aRecord = tmCodeMaintDAO.getSurveyFollowUp(aSurveyFollowUp, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aSurveyFollowUp.equals(aRecord.getSurveyFreq()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "survey follow up", aSurveyFollowUp);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateSkillClassification(String aSkillClassification, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidateWithLookupFieldBlankAllowed(aSkillClassification, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GInspSkillClass aRecord = tmCodeMaintDAO.getSkillClassification(aSkillClassification, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && aSkillClassification.equals(aRecord.getSkillClass()) && "A".equals(aRecord.getRStatus()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "skill classification", aSkillClassification);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateCategoryCodeForCA(String value, List<String> businessUnitList, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            CaCategory caCategory = correctiveActionDAO.getCaCategoryCode(value, businessUnitList);
            GCategory gCategoryforCa = correctiveActionDAO.getGCategoryCodeForCA(value, businessUnitList);
            resultPair.isSuccessful = (!isNull(caCategory) && value.equals(caCategory.getCaCategory())) || (!isNull(gCategoryforCa) && value.equals(gCategoryforCa.getCategory()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Category Code", value);
            }
        }
        return resultPair;
    }

    public ResultAndMessage validateGDefectLocation(String value, List<String> businessUnitList, EnumTypes.MODULE_NAME moduleName,  ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GDefectLocation gDefectLocation = defectLocationDAO.getGDefectLocationByModuleName(value, moduleName, businessUnitList);
            resultPair.isSuccessful = (!isNull(gDefectLocation) && value.equals(gDefectLocation.getDefectLocation()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Defect Location", value);
            }
        }
        return resultPair;
    }

    public static boolean isValidEmailAddress(String emailAddress) {
        EmailValidator validator = EmailValidator.getInstance();
        return validator.isValid(emailAddress);
    }

    public String validateNotificationTemplate (String description, String moduleType, String businessUnit, ValidationType validationType) {
        if (validationType.equals(ValidationType.NullAllow) && isNullorEmpty(description)) {
            return "";
        }
        if (isNull(notificationTemplateDAO.getNotificationTemplate(description, moduleType, businessUnitService.getBusinessUnitList(businessUnit)))) {
            return "INVALID_NOTIFICATION_TEMPLATE";
        }
        return "";
    }

    public ResultAndMessage validateParentSupplier(String value, String aBusinessUnit, ValidationType aValidationType) {
        return validateParentSupplier(null, value, aBusinessUnit, aValidationType);
    }

    public ResultAndMessage validateParentSupplier(Session session, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if(commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GVendor aRecord;
            if(session == null) {
                aRecord = gVendorDAO.getGVendor(value, aBusinessUnit);
            } else {
                aRecord = gVendorDAO.getGVendor(session, value, aBusinessUnit);
            }
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getVNumber()));
            if(!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Supplier number", value);
            }
        }

        return resultPair;
    }

    public void validateRISpecificCritInput(SaveDeleteRiSpecCritRequestDTO request) throws Exception {
        if(isNullorEmpty(request.getCritRecord().getCritCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCritRecord().getCritCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(isNullorEmpty(request.getBusinessUnit())) {
            throw new Exception("Business Unit input must be provided.");
        }
        if(isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(!"I".equals(request.getrStatus())) {
            if(isNullorEmpty(request.getCritRecord().getPlanCode())) {
                throw new Exception("Sampling Method must be provided");
            }
            if(request.getCritRecord().getPercentQty() == null && (!request.getrStatus().equals("I"))) {
                throw new Exception("Sampling quantity or Percent value must be provided.");
            }
            if(request.getCritRecord().getAql() == null && (!request.getCritRecord().getPlanCode().equals("%"))) {
                throw new Exception("AQL level must be specified for the given sampling method.");
            }
            if(isNullorEmpty(request.getCritRecord().getInspectionLevel()) && (!request.getCritRecord().getPlanCode().equals("%"))) {
                throw new Exception("Inspection level must be specified for the given sampling method.");
            }
            Long minDecimalPrecision = request.getCritRecord().getMinimumDecimalPrecision();
            if(minDecimalPrecision != null && (minDecimalPrecision < 1 || minDecimalPrecision > 6)) {
                throw new Exception("Minimum decimal precision value must be between 1 and 6.");
            }
            if(request.getCritRecord().getSpecMin() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMin()))) {
                throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getNegativeTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getNegativeTolerance()))) {
                throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getTarget() != null && (!validateToleranceCharacteristics(request.getCritRecord().getTarget()))) {
                throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getBilateralTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getBilateralTolerance()))) {
                throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getSpecMax() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMax()))) {
                throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getPositiveTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getPositiveTolerance()))) {
                throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
        }
    }

    public void validateRICommCritInput(SaveDeleteRiCommonCritRequestDTO request) throws Exception {
        if(isNullorEmpty(request.getCritRecord().getCritCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCritRecord().getCritCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(isNullorEmpty(request.getBusinessUnit())) {
            throw new Exception("Business Unit input must be provided.");
        }
        if(isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(!"I".equals(request.getrStatus())) {
            if(isNullorEmpty(request.getCritRecord().getPlanCode())) {
                throw new Exception("Sampling Method must be provided");
            }
            if(request.getCritRecord().getPercentQty() == null && (!request.getrStatus().equals("I"))) {
                throw new Exception("Sampling quantity or Percent value must be provided.");
            }
            if(request.getCritRecord().getAql() == null && (!request.getCritRecord().getPlanCode().equals("%"))) {
                throw new Exception("AQL level must be specified for the given sampling method.");
            }
            if(isNullorEmpty(request.getCritRecord().getInspectionLevel()) && (!request.getCritRecord().getPlanCode().equals("%"))) {
                throw new Exception("Inspection level must be specified for the given sampling method.");
            }
            Long minDecimalPrecision = request.getCritRecord().getMinimumDecimalPrecision();
            if(minDecimalPrecision != null && (minDecimalPrecision < 1 || minDecimalPrecision > 6)) {
                throw new Exception("Minimum decimal precision value must be between 1 and 6.");
            }
            if(request.getCritRecord().getSpecMin() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMin()))) {
                throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getNegativeTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getNegativeTolerance()))) {
                throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getTarget() != null && (!validateToleranceCharacteristics(request.getCritRecord().getTarget()))) {
                throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getBilateralTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getBilateralTolerance()))) {
                throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getSpecMax() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMax()))) {
                throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
            if(request.getCritRecord().getPositiveTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getPositiveTolerance()))) {
                throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
            }
        }
    }

    public void validateIPCommCritInput(SaveIpCommonCriteriaRequestDTO request) throws Exception {
        if(isNullorEmpty(request.getCritRecord().getCritCode())) {
            throw new Exception("Criteria code input must be provided.");
        }
        if(request.getCritRecord().getCritCode().contains("%")) {
            throw new Exception("Criteria code input must not have invalid characters - %, ', ~.");
        }
        if(isNullorEmpty(request.getrStatus())) {
            throw new Exception("Record Status must be provided. A - Create or update active record, I - delete request");
        }
        if(isNullorEmpty(request.getCritRecord().getPlanCode())) {
            throw new Exception("Sampling Method must be provided");
        }
        if(request.getCritRecord().getPercentQty() == null && (!request.getrStatus().equals("I"))) {
            throw new Exception("Sampling quantity or Percent value must be provided.");
        }
        if(request.getCritRecord().getAql() == null && (!request.getCritRecord().getPlanCode().equals("%"))) {
            throw new Exception("AQL level must be specified for the given sampling method.");
        }
        if(isNullorEmpty(request.getCritRecord().getInspectionLevel()) && (!request.getCritRecord().getPlanCode().equals("%"))) {
            throw new Exception("Inspection level must be specified for the given sampling method.");
        }
        Long minDecimalPrecision = request.getCritRecord().getMinimumDecimalPrecision();
        if(minDecimalPrecision != null && (minDecimalPrecision < 1 || minDecimalPrecision > 6)) {
            throw new Exception("Minimum decimal precision value must be between 1 and 6.");
        }
        if(request.getCritRecord().getSpecMin() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMin()))) {
            throw new Exception("Minimum characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getCritRecord().getNegativeTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getNegativeTolerance()))) {
            throw new Exception("Negative Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getCritRecord().getTarget() != null && (!validateToleranceCharacteristics(request.getCritRecord().getTarget()))) {
            throw new Exception("Target characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getCritRecord().getBilateralTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getBilateralTolerance()))) {
            throw new Exception("Bilateral tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getCritRecord().getSpecMax() != null && (!validateToleranceCharacteristics(request.getCritRecord().getSpecMax()))) {
            throw new Exception("Maximum characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
        if(request.getCritRecord().getPositiveTolerance() != null && (!validateToleranceCharacteristics(request.getCritRecord().getPositiveTolerance()))) {
            throw new Exception("Positive Tolerance characteristic must have a value between -9999999.999999 & 9999999.999999.");
        }
    }

    private static boolean validateToleranceCharacteristics(BigDecimal inputVal) {
        BigDecimal minimumValue = BigDecimal.valueOf(-9999999.999999);
        BigDecimal maximumValue = BigDecimal.valueOf(9999999.999999);
        boolean isValidValue=false;
        if(inputVal != null) {
            isValidValue = (inputVal.compareTo(minimumValue) >= 0 &&
                    inputVal.compareTo(maximumValue) <= 0);
        }
        return isValidValue;
    }
}
