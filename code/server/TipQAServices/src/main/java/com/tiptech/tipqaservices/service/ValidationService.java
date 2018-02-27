/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqaservices.dto.PartNumberValidationResponseDTO;
import com.tiptech.tipqaservices.dto.TraceableConfigurationGetRequestDTO;
import com.tiptech.tipqaservices.dto.UlLlDupCheckResponseDTO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtCustTrans;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtTransUse;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtVendUse;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.AssetRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Optional;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 *
 * @author lgh
 */
@Service(value = "ValidationService")
@Scope("singleton")
public class ValidationService {

    final static Logger logger = LogManager.getLogger(ValidationService.class);
    
    private static final String WARNING = "WARNING: ";
    private static final String ERROR = "ERROR: ";
    private static final String NOT_FOUND = "The %s, %s, could not be found.";
    private static final String REQUIRED = "The %s field requires a value.";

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

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private DefectCodesDAO defectCodesDAO;

    @Autowired
    private FactoryDAO factoryDAO;

    @Autowired
    private LocationDAO locationDAO;

    @Autowired
    private ProgramDAO programDAO;

    @Autowired
    private PartCriticalityDAO partCriticalityDAO;

    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private UserService userService;
    
    @Autowired
    private ToolDAO toolDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private SupplierDAO supplierDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;

    private boolean commonValidate(String value, ValidationType aValidationType) {
        if (aValidationType.equals(ValidationType.Off)) {
            return true;
        } else {
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(value) || value.isEmpty())) {
                return true;
            } else {
                return false;
            }
        }
    }

    public ResultAndMessage validatePart(String aPartNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
        
        if (commonValidate(aPartNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            
            GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, businessUnits);
            resultPair.isSuccessful = (!isNull(aPartRecord) && aPartNumber.equals(aPartRecord.getPartNumber()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part number", aPartNumber);
            }
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(aPartNumber) || aPartNumber.isEmpty())) {
                resultPair.isSuccessful = true;
            } else {
                aPartRecord = itemDAO.getItemMaster(aPartNumber, businessUnits);

                resultPair.isSuccessful = (!isNull(aPartRecord) && aPartNumber.equals(aPartRecord.getPartNumber()));
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateFactory(String aFactory, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aFactory, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GFactoryCode aFactoryRecord = factoryDAO.getFactory(aFactory, businessUnits);
            resultPair.isSuccessful = (!isNull(aFactoryRecord) && aFactory.equals(aFactoryRecord.getFactoryCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "factory code", aFactory);
            }
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateLocation(String aLocation, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aLocation, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GLocationCodes aLocationRecord = locationDAO.getLocation(aLocation, businessUnits);
            resultPair.isSuccessful = (!isNull(aLocationRecord) && aLocation.equals(aLocationRecord.getLocateCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "location code", aLocation);
            }
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateProgram(String aProgram, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aProgram, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GProgramCode aProgramRecord = programDAO.getProgram(aProgram, businessUnits);
            resultPair.isSuccessful = (!isNull(aProgramRecord) && aProgram.equals(aProgramRecord.getProgramCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "program code", aProgram);
            }
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validatePartCriticality(String aPartCriticality, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aPartCriticality, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GPartCriticality aPartCriticalityRecord = partCriticalityDAO.getPartCriticality(aPartCriticality, businessUnits);
            resultPair.isSuccessful = (!isNull(aPartCriticalityRecord) && aPartCriticality.equals(aPartCriticalityRecord.getPartCriticalityCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part criticality code", aPartCriticality);
            }
        }

        return resultPair;
    }

    //mob 3/29/16 #32187
    public ResultAndMessage validateWorkCenter(String aWorkCenter, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aWorkCenter, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GWorkCenter aWorkCenterRecord = workCenterDAO.getWorkCenter(aWorkCenter, businessUnits);
            resultPair.isSuccessful = (!isNull(aWorkCenterRecord) && aWorkCenter.equals(aWorkCenterRecord.getWorkCenter()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work center", aWorkCenter);
            }
        }

        return resultPair;
    }

    public PartNumberValidationResponseDTO validatePartNumber(String partNumber, String businessUnit, String masterBusinessUnit) {
        PartNumberValidationResponseDTO partNumberValidationResponseDTO = new PartNumberValidationResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnits);
        if (gItemMaster == null) {
            partNumberValidationResponseDTO.setIsValid(false);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
        } else {
            partNumberValidationResponseDTO.setIsValid(true);
            partNumberValidationResponseDTO.setBusinesUnit(businessUnit);
            partNumberValidationResponseDTO.setTraceBySerialNumber(gItemMaster.getTraceBySerialNumber());
            partNumberValidationResponseDTO.setTraceByHeatCode(gItemMaster.getTraceByHeatCode());
            partNumberValidationResponseDTO.setTraceByLotCode(gItemMaster.getTraceByLotCode());
            partNumberValidationResponseDTO.setPartDesc(gItemMaster.getPartDesc());
        }
        return partNumberValidationResponseDTO;
    }

    public ResultAndMessage validateWorkOrder(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            if (aValidationType.equals(ValidationType.NullAllow)) {
                resultPair.isSuccessful = true;
            } else {
                GWorkOrders aRecord = workOrderDAO.getGWorkOrder(value, aBusinessUnit);
                resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getWorkOrder()));
                if (!resultPair.isSuccessful) {
                    resultPair.message = constructFailMessage(aValidationType, "work order", value);
                }
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateOperation(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GOperation aRecord = operationDAO.getOperation(value, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getOperationCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "operation code", value);
            }
        }

        return resultPair;
    }

    public ResultAndMessage validateDefectCode(String moduleType, String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
            GDefectCodes aRecord = defectCodesDAO.getDefectCode(moduleType, value, businessUnits);
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getDefectCode()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "defect code", value);
            }
        }

        return resultPair;
    }
    
    public ResultAndMessage validateToolNumber(String aToolNumber, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(aToolNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GtMaster toolRecord = toolDAO.getToolNumber(aToolNumber, aBusinessUnit);
            resultPair.isSuccessful = (!isNull(toolRecord) && aToolNumber.equals(toolRecord.getToolNum()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Tool Number", aToolNumber);
            }
        }

        return resultPair;            
    }

    private String constructFailMessage(ValidationType aValidationType, String aField, String aValue) {
        String result;

        if (aValidationType.equals(ValidationType.Lookup)) {
            result = WARNING;
        } else {
            result = ERROR;
        }

        if (aValidationType.equals(ValidationType.NullAllow)) {
            result += String.format(REQUIRED, aField);
        } else {
            result += String.format(NOT_FOUND, aField, aValue);
        }

        return result;
    }

    public UlLlDupCheckResponseDTO upperLevelLowerLevelDupCheck(TraceableConfigurationGetRequestDTO requestDTO) {
        UlLlDupCheckResponseDTO ulLlDupCheckResponseDTO = new UlLlDupCheckResponseDTO();
        BeanUtils.copyProperties(ulLlDupCheckResponseDTO, requestDTO);
        BigDecimal duplicateCount = BigDecimal.ZERO;
        ulLlDupCheckResponseDTO.setAllowDupLlForAQty("F");
        ulLlDupCheckResponseDTO.setAllowDupLlForQty(0L);
        ulLlDupCheckResponseDTO.setDuplicateCount(duplicateCount.longValue());
        
        List<SnUpperLevel> snUpperLevelList = itemDAO.getLevels(requestDTO.getBusinessUnit(), requestDTO.getSerialNumber(), requestDTO.getUlsn(), requestDTO.getPartNumber());
        if (snUpperLevelList.isEmpty()) {
            ulLlDupCheckResponseDTO.setResult(false);
            return ulLlDupCheckResponseDTO;
        } else {
            SnUpperLevel snUpperLevel = snUpperLevelList.get(0);
            ulLlDupCheckResponseDTO.setResult(true);
            ulLlDupCheckResponseDTO.setUlPartNumber(snUpperLevel.getUlPartNumber());
            ulLlDupCheckResponseDTO.setUlSerialNumber(snUpperLevel.getUlSerialNumber());
            ulLlDupCheckResponseDTO.setUlRev(snUpperLevel.getUlRev());
            ulLlDupCheckResponseDTO.setDuplicateCount(1L);  //At least one at this point. If the Item Master duplicate parameter is not enabled then a count of one to indicate a duplicate is all we need.
            
            List<String> businessUnits = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());
            GItemMaster gItemMaster = itemDAO.getItemMaster(requestDTO.getPartNumber(), businessUnits);
            
            //mob 7/15/16 #32909: I believe we should check AllowDupLlForAQty flag first
            if (gItemMaster != null && ("T".equals(gItemMaster.getAllowDupLlForAQty())) && (gItemMaster.getAllowDupLlForQty() != null && gItemMaster.getAllowDupLlForQty() > 0)) {
                ulLlDupCheckResponseDTO.setAllowDupLlForAQty(gItemMaster.getAllowDupLlForAQty());  //mob 7/15/16 #32909: Not sure why it was hardcoded earlier //setAllowDupLlForAQty("T")
                ulLlDupCheckResponseDTO.setAllowDupLlForQty(gItemMaster.getAllowDupLlForQty());           
                
                duplicateCount = itemDAO.getUlLlDupCount(requestDTO.getSerialNumber(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), requestDTO.getUlsn());
                if (duplicateCount != null) {
                    //mwi 6/16/2016 #32861 - changed the comparison to match the thick client.
                    if (gItemMaster.getAllowDupLlForQty() < (duplicateCount.longValue() + 1)) {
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
        if(!StringUtils.isEmpty(expectedSkill)) {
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
        ToolNumberEnteredValidateResponseDTO response = new ToolNumberEnteredValidateResponseDTO();
        response.setValidated(false);
        response.setAskToContinue(false);
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        StringBuilder message = new StringBuilder(2048);
        
        if (StringUtils.isEmpty(req.getToolNum())) {  //Blanks are not allowed despite any null allow validation setting. 
            message.append("Please enter a valid Tool Number.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);               
        } else {
            ValidationType gageValidate = ValidationType.fromString(req.getGageValidate());
            ResultAndMessage rep = validateToolNumber(req.getToolNum(), req.getBusinessUnit(), gageValidate);
            if (rep.isSuccessful == false) {
                message.append(rep.message);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);               
            } else {
                //Get tool record
                GtMaster toolRecord = toolDAO.getToolNumber(req.getToolNum(), req.getBusinessUnit());
                if(!isNull(toolRecord)) {
                    response.setToolNumDesc(toolRecord.getToolNumDesc());
                    Date currentDBDate = dateUtils.getCurrentDBDate(); 
                    //Over due for calibration
                    boolean done = false;
                    if (toolRecord.getCalDueDate() != null && toolRecord.getCalDueDate().before(currentDBDate)) {
                        if (gageValidate.equals(ValidationType.Lookup)) {
                            message.append("This tool is overdue for calibration.  ");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);                   
                            response.setAskToContinue(true);
                        } else if (gageValidate.equals(ValidationType.Validation) || gageValidate.equals(ValidationType.NullAllow)) {
                            message.append("Cannot use a tool that is overdue for calibration.  ");
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);                            
                            response.setAskToContinue(false);
                            done = true;
                        }
                    }
                    if (!done) {
                        //Get tool status record.
                        if(toolRecord.getGtStatusCode() != null) {
                            GtStatus gtToolStatusRecord = toolDAO.getToolStatus(toolRecord.getGtStatusCode(), req.getBusinessUnit());
                            if(!isNull(gtToolStatusRecord)){
                                //Check Prevent mod usage
                                if("T".equalsIgnoreCase(gtToolStatusRecord.getPreventModUsage())) {
                                    message.append(String.format("Tool %s is currently set to a Status which is marked as Prevent Usage. Cannot Record the tool.  ", req.getToolNum()));
                                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);    
                                    response.setAskToContinue(false);
                                    done = true;
                                }
                            }
                        }
                    }
                    if (!done) {
                        //Failed Calibration ref. #24195
                        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
                        GtType gtTypeRecord = toolDAO.getGtType(toolRecord.getGtype(), businessUnits);
                        if(!isNull(gtTypeRecord)){
                            if ("F".equalsIgnoreCase(toolRecord.getPassFail()) && "F".equalsIgnoreCase(gtTypeRecord.getAlwRecToolIfCalFail())) {
                                message.append(String.format("The Tool Number %s have failed calibration inspection. Due to GT Type setup, the Record Tool(s) Usage cannot be done at this time.  ", req.getToolNum()));
                                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);                     
                                response.setAskToContinue(false);
                                done = true; 
                            }
                        }
                    }
                    if (!done) {
                        String skillMsg = validateSkillLevel(req.getSkillsToEmpList(), toolRecord.getSkillLevel());
                        if (!StringUtils.isEmpty(skillMsg)) {
                            message = message.append(String.format("This Tool Recording is not allowed.  The Skill Level '%s' is not obtained or Skill is expired.  ", skillMsg));
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);                     
                            response.setAskToContinue(false);
                            done = true;                             
                        } 
                    }
                    if (response.isAskToContinue()) {
                        message.append("Do you wish to continue?");
                    }
                    if (message.toString().equals("")) {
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

    public ResultAndMessage validateSupplier(String value, String aBusinessUnit, ValidationType aValidationType) {
        ResultAndMessage resultPair = new ResultAndMessage();

        if (commonValidate(value, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GVendor aRecord = supplierDAO.getSupplier(value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aRecord) && value.equals(aRecord.getVNumber()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "Supplier number", value);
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
        
        /** TODO!!!  How do we get Master Business Unit? */
        GtType gtType = toolDAO.getGtType(toolType, asset.getBusinessUnit(), null /*asset.getMasetBusinessUnit()*/);
	

        resultPair = validateAssetEmployee(asset, gtType, toolType);
        if (!resultPair.isSuccessful) {
            return resultPair.message;
        }
        
        resultPair = checkToolAvailable(asset, asset.getToolNum(), toolType, asset.getTransactionType());  	
        if (!resultPair.isSuccessful) {
            sb.append(resultPair.message);
        }
            
        if (asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)) {
            resultPairs = checkSubToolAvailable(asset, toolType, asset.getTransactionType());
            if (!resultPairs.isEmpty()) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }

            resultPair = validatePreventUsage(asset, toolType, stockRoom);
            if (!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPair = validateRecalcDueDate(asset, tool, gtType);
            if (!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            //re-using the exising code for skill level / expired skills validation
            String skillMsg = validateSkillLevel(
                    userDAO.getGSkillsToEmpList(asset.getRequestingEmployee(), 
                            asset.getBusinessUnit()), 
                            tool.getSkillLevel());
            if (!skillMsg.isEmpty()) {
                sb.append(skillMsg);
            }

            resultPair = validateFailedCalibration(asset, tool, gtType);
            if (!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPairs = validateCalibrationCheckOut(asset, tool, gtType);
            if (!resultPair.isSuccessful) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }
            
            resultPair = validateTestStation(asset, gtType);
            if (!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }
        }
        else if (asset.getTransactionType().equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE)) {
            resultPair = validateMaintenanceDetails(asset);
            if (!resultPair.isSuccessful) {
                sb.append(resultPair.message);
            }

            resultPairs = validateCalibrationCheckIn(asset, tool, gtType);
            if (!resultPairs.isEmpty()) {
                resultPairs.stream().forEach(rp -> sb.append(rp.message));
            }
        }

        return sb.toString().trim();
    }
        
    private List<ResultAndMessage> checkSubToolAvailable(AssetRequestDTO asset, String toolType, ASSET_TRANSACTION_TYPE assetTranType) throws InstantiationException, IllegalAccessException {
	ResultAndMessage resultPair;
	List<ResultAndMessage> resultPairs = new ArrayList();
	List<GtTstStation> gtTstStations = toolDAO.getGtTstStations(asset.getToolNum(), asset.getBusinessUnit());
	for(GtTstStation gtTstStation : gtTstStations) {
            resultPair = checkToolAvailable(asset, gtTstStation.getSubToolNum(), toolType, assetTranType);
            if (!resultPair.isSuccessful) {
                resultPairs.add(resultPair);
            }
	}
	return resultPairs;
    }
	
    private ResultAndMessage checkToolAvailable(AssetRequestDTO asset, String toolNum, String toolType, ASSET_TRANSACTION_TYPE assetTranType) throws InstantiationException, IllegalAccessException {
	ResultAndMessage resultPair;
	//GT_TOOL_USE
	resultPair = validateToolUse(GtToolUse.class, asset, toolNum, toolType, assetTranType, "checked out");
        /** TODO!!!  Currently commented out these validations until figure out the issue in toolDAO.getGtUseObject for GtVendUse */
//	//GT_VEND_USE
	if (resultPair.isSuccessful) {
            resultPair = validateToolUse(GtVendUse.class, asset, toolNum, toolType, assetTranType, "checked out to vendor");
            //GT_TRANS_USE
            if (resultPair.isSuccessful) {
		resultPair = validateToolUse(GtTransUse.class, asset, toolNum, toolType, assetTranType, "transferred out");
                //GT_CUST_TRANS
                if (resultPair.isSuccessful) {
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
	if (!resultPair.isSuccessful) {
            //get the out employee via reflection
            BeanWrapper brToolUse = new BeanWrapperImpl(gtObj);
            java.beans.PropertyDescriptor pd = brToolUse.getPropertyDescriptor("outEmployee");
            Object outEmployeeVal = brToolUse.getPropertyValue(pd.getName());
            pd = brToolUse.getPropertyDescriptor("toolNumStatus");
            Object toolNumStatusVal = brToolUse.getPropertyValue(pd.getName());
            if ((assetTranType.equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_OUT_EMPLOYEE)) && ("O".equals(toolNumStatusVal))) {
                resultPair.message = String.format(CHK_TOOL_AVAILAIBLE, toolNum, msgExt, outEmployeeVal);
            }
            else if ((assetTranType.equals(EnumTypes.ASSET_TRANSACTION_TYPE.CHECK_IN_EMPLOYEE)) && ("I".equals(toolNumStatusVal))) {
		resultPair.message = String.format(CHK_TOOL_AVAILAIBLE_EMP, toolNum, outEmployeeVal);
            }
            else {
                resultPair.isSuccessful = true;
            }
                
	}
        return resultPair;         
    }
	
    private ResultAndMessage validatePreventUsage(AssetRequestDTO asset, String toolType, String stockRoom) {
        ResultAndMessage resultPair = new ResultAndMessage();

        resultPair.isSuccessful = !toolDAO.getPreventTransCheckOut(asset.getToolNum(), toolType, stockRoom, asset.getBusinessUnit());
        if (!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_PREVENT_USAGE, asset.getToolNum());
        }
        return resultPair;
    }

	
    private ResultAndMessage validateRecalcDueDate(AssetRequestDTO asset, GtMaster tool, GtType gtType) {
	ResultAndMessage resultPair = new ResultAndMessage();
	resultPair.isSuccessful = ("F".equals(gtType.getCalDueOnRecalcStatus())  || ("F".equals(tool.getRecalcCalDue())));
	if (!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_RECALCDUE_DATE, asset.getToolNum());
	}
        return resultPair;
    }
	

    private ResultAndMessage validateFailedCalibration(AssetRequestDTO asset, GtMaster tool, GtType gtType) {
        ResultAndMessage resultPair = new ResultAndMessage();
        resultPair.isSuccessful = ("T".equals(gtType.getChkOutIfCalFail())) || ("T".equals(tool.getPassFail()));
        if (!resultPair.isSuccessful) {
                resultPair.message = String.format(VALIDATE_FAILED_CALIBRATION, asset.getToolNum());
        }
        return resultPair;
    }


    private List<ResultAndMessage> validateCalibrationCheckOut(AssetRequestDTO asset, GtMaster tool, GtType gtType) throws SQLException {
        ResultAndMessage resultPair = new ResultAndMessage();
	List<ResultAndMessage> resultPairs = new ArrayList();
        Date currentDBDate = dateUtils.getCurrentDBDate();
        Date dCalDate;

        if (!"N".equals(gtType.getCalDueBfCkOut())) {   //CalDue
            dCalDate = tool.getCalDueDate();
            if (!isNull(dCalDate) && dCalDate.before(currentDBDate)) {
                if ("P".equals(gtType.getCalDueBfCkOut())) {
                    resultPair.message = String.format(VALIDATE_CALIBRATION, asset.getToolNum(), "Cannot Check Out.");
                }
                else if ("M".equals(gtType.getCalDueBfCkOut())) {
                    resultPair.message = String.format(VALIDATE_CALIBRATION, asset.getToolNum(), "");
                }
                resultPair.isSuccessful = Boolean.FALSE;
                resultPairs.add(resultPair);
            }
        }

        if (!"N".equals(gtType.getPmDueBfCkOut())) {    //PmDue
            StringBuffer bMsg = new StringBuffer();
            String comma = "";
            List<GtPreventMaintenance> pms = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), "", "");

            for(GtPreventMaintenance pm : pms) {
                if (!isNull(pm.getPmDueDate()) && pm.getPmDueDate().before(currentDBDate)) {
                    bMsg.append(comma)
                        .append(pm.getPmType())
                        .append("M".equals(gtType.getPmDueOnCkIn()) && "Interval".equals(pm.getPmType()) ? " = " + pm.getIntervalType() : "");
                    comma = ", ";
                }
            }
            if (!(bMsg.toString().isEmpty())) {
                resultPair = new ResultAndMessage();
                resultPair.isSuccessful = Boolean.FALSE;
                resultPair.message = String.format(VALIDATE_CALIB_CHECK_IN, "PM", asset.getToolNum(), ("P".equals(gtType.getPmDueOnCkIn()) ) ? "Cannot check out." : "") + " for " + bMsg;
                resultPairs.add(resultPair);
            }
        }
        return resultPairs;
    }
    
    
    private List<ResultAndMessage> validateCalibrationCheckIn(AssetRequestDTO asset, GtMaster tool, GtType gtType) throws SQLException {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        ResultAndMessage resultPair;
	List<ResultAndMessage> resultPairs = new ArrayList();
        
        //CAL_DUE_ON_CK_IN
        if ("T".equals(gtType.getCalDueOnCkIn()) && !isNull(tool.getCalDueDate()) && tool.getCalDueDate().before(currentDBDate)) {
            resultPair = new ResultAndMessage();
            resultPair.isSuccessful = Boolean.FALSE;
            resultPair.message = String.format(VALIDATE_CALIB_CHECK_IN, "Calibration", asset.getToolNum(), "");
            resultPairs.add(resultPair);
        }
        //PM_DUE_ON_CK_IN
        if ("T".equals(gtType.getPmDueOnCkIn())) {
            StringBuffer bMsg = new StringBuffer();
            String comma = "";
            List<GtPreventMaintenance> pms = toolDAO.getGtPMs(asset.getToolNum(), asset.getBusinessUnit(), "", "");
            for(GtPreventMaintenance pm : pms) {
                if (!isNull(pm.getPmDueDate()) && pm.getPmDueDate().before(currentDBDate)) {
                    bMsg.append(comma)
                        .append(pm.getPmType())
                        .append("Interval".equals(pm.getPmType()) ? " = " + pm.getIntervalType() : "");
                    comma = ", ";
                }
            }
            if (!(bMsg.toString().isEmpty())) {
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
        if (!resultPair.isSuccessful) {
            // I thimk we can refactor this portion
            if ("M".equals(gtType.getWarnIfToolKitEmployee())) {
                resultPair.message = String.format(VALIDATE_TST_STATION, asset.getToolNum(), "");
            }
            else if ("M".equals(gtType.getWarnIfToolKitEmployee())) {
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
       if (!resultPair.isSuccessful) {
            resultPair.message = String.format(VALIDATE_TOOL_MAINT, asset.getToolNum());
        }
        return resultPair;         
    }
    
    private AcIds validateLoginid(String loginid, ResultAndMessage resultPair) {
        resultPair.isSuccessful = true; 
        String tempLoginid = loginid;
       
       AcIds loginAlias = businessUnitDAO.getLoginAlias(tempLoginid);
       if (loginAlias != null){
           tempLoginid = loginAlias.getLoginid();
       }

       AcIds acIds = businessUnitDAO.getAcIds(tempLoginid);
       if (acIds == null ) {
           resultPair.isSuccessful = false;
           resultPair.message = "Invalid login id or password";  
       }  
       
       return acIds;
    }
    
    private ResultAndMessage validateAssetEmployee(AssetRequestDTO asset, GtType gtType, String toolType) throws Exception {
        ResultAndMessage resultPair = new ResultAndMessage();
        AcIds acIds = null;
        
        resultPair.isSuccessful = true;

        String providedLoginid = asset.getLoginId();
        String requesting = asset.getRequestingEmployee();
        
        if (isNullorEmpty(requesting)) {
            requesting = providedLoginid;
        }
        
        if(gtType == null){ 
            throw new Exception("No GT types available for the business unit "+ asset.getBusinessUnit() + " and "+"tool type " + toolType);
        }else{
            if(asset.getIsFromHandHeld() == null || asset.getIsFromHandHeld() == false){
            if ("T".equals(gtType.getEmployeeValidateTrans())) {
                acIds = validateLoginid(requesting, resultPair);

                if (!resultPair.isSuccessful) {
                        requesting = requesting.substring(3); //GE's employee bar codes may have 3 char appended, so try again.
                        acIds = validateLoginid(requesting, resultPair);
                    }

                    if (!resultPair.isSuccessful) {
                        resultPair.message = VALIDATE_REQUESTING_EMPLOYEE;
                    }
                }

                if (resultPair.isSuccessful && "T".equals(gtType.getPromptPasswd()) && (!requesting.equalsIgnoreCase(providedLoginid))) {           
                    String providedPassword = asset.getRequestingPassword();
                    if (isNullorEmpty(providedPassword)) {
                        resultPair.isSuccessful = false;
                        resultPair.message = VALIDATE_PASSWORD_REQUIRED;
                    } else {
                        if (!userService.validate(providedPassword, acIds.getLoginid(), acIds)) {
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
        List<String> businessUnits = businessUnitService.getBusinessUnitList(aBusinessUnit);
        
        //Validate part number
        GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, businessUnits);
        resultPair.isSuccessful = (aPartRecord != null && aPartNumber.equals(aPartRecord.getPartNumber()));
        if (!resultPair.isSuccessful) {
            resultPair.message = "PART_NOT_FOUND_IN_DATABASE";
        }
        
        //Validate MFG part number
        if(resultPair.isSuccessful && !StringHelper.isNullorEmpty(mfgPartNumber)){
            List<GAltItem> aMfgPartRecord = itemDAO.getAtlItem(aPartNumber, mfgPartNumber, businessUnits);
            resultPair.isSuccessful = !aMfgPartRecord.isEmpty();
            if (!resultPair.isSuccessful) {
                resultPair.message = "MFG_PART_NOT_FOUND_IN_DATABASE";
            }
        }
        return resultPair;
    }

}