/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.FactoryDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.LocationDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.PartCriticalityDAO;
import com.tiptech.tipqadatamodel.dao.ProgramDAO;
import com.tiptech.tipqadatamodel.dao.SupplierDAO;
import com.tiptech.tipqadatamodel.dao.ToolDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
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
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.enums.ValidationType;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import com.tiptech.tipqaservices.util.ResultAndMessage;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Optional;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

/**
 *
 * @author lgh
 */
@Service
@Scope("singleton")
public class ValidationService {

    final static Logger logger = LogManager.getLogger(ValidationService.class);
    
    private static final String WARNING = "WARNING: ";
    private static final String ERROR = "ERROR: ";
    private static final String NOT_FOUND = "The %s, %s, could not be found.";
    private static final String REQUIRED = "The %s field requires a value.";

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
    private SupplierDAO supplierDAO;

    private boolean commonValidate(String value, ValidationType aValidationType) {
        if(isNull(aValidationType)){
            throw new IllegalArgumentException(objToString(aValidationType, ValidationType.class));
        }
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

        if (commonValidate(aPartNumber, aValidationType)) {
            resultPair.isSuccessful = true;
        } else {
            GItemMaster aPartRecord = itemDAO.getItemMaster(aPartNumber, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aPartRecord) && aPartNumber.equals(aPartRecord.getPartNumber()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "part number", aPartNumber);
            }
            if (aValidationType.equals(ValidationType.NullAllow) && (isNull(aPartNumber) || aPartNumber.isEmpty())) {
                resultPair.isSuccessful = true;
            } else {
                aPartRecord = itemDAO.getItemMaster(aPartNumber, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));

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
            GFactoryCode aFactoryRecord = factoryDAO.getFactory(aFactory, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
            GLocationCodes aLocationRecord = locationDAO.getLocation(aLocation, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
            GProgramCode aProgramRecord = programDAO.getProgram(aProgram, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
            GPartCriticality aPartCriticalityRecord = partCriticalityDAO.getPartCriticality(aPartCriticality, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
            GWorkCenter aWorkCenterRecord = workCenterDAO.getWorkCenter(aWorkCenter, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
            resultPair.isSuccessful = (!isNull(aWorkCenterRecord) && aWorkCenter.equals(aWorkCenterRecord.getWorkCenter()));
            if (!resultPair.isSuccessful) {
                resultPair.message = constructFailMessage(aValidationType, "work center", aWorkCenter);
            }
        }

        return resultPair;
    }

    public PartNumberValidationResponseDTO validatePartNumber(String partNumber, String businessUnit, String masterBusinessUnit) {
        PartNumberValidationResponseDTO partNumberValidationResponseDTO = new PartNumberValidationResponseDTO();
        GItemMaster gItemMaster = itemDAO.getItemMaster(partNumber, businessUnit, masterBusinessUnit);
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
            GOperation aRecord = operationDAO.getOperation(value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
            GDefectCodes aRecord = defectCodesDAO.getDefectCode(moduleType, value, aBusinessUnit, userService.getParentBusinessUnit(aBusinessUnit));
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
        if(isNull(requestDTO)){
            throw new IllegalArgumentException(objToString(requestDTO, TraceableConfigurationGetRequestDTO.class));
        }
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

            GItemMaster gItemMaster = itemDAO.getItemMaster(requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), requestDTO.getMasterBusinessUnit());
            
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
        if(isNull(req)){
            throw new IllegalArgumentException(objToString(req, ToolNumberEnteredValidateRequestDTO.class));
        }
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
                        GtType gtTypeRecord = toolDAO.getGtType(toolRecord.getGtype(), req.getBusinessUnit(), req.getMasterBusinessUnit());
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


}