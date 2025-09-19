// LINT_TAG 3753F7974B1C3CCF78BE6D5DFAD1F76E50C8D1965A8EAADB8FEFFA7C32D8ED0A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnProcResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.sql.SQLException;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Service(value = "SnProcService")
@Scope("singleton")
public class SnProcService {
    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    SnSetupDAO snSetupDAO;
    
    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;
    
    @Autowired
    WorkOrderDAO workOrderDAO;
    
    @Autowired
    InspectionDAO inspectionDAO;
    
    @Autowired
    ToolUsageService toolUsageService;
    
    @Autowired
    MemoService memoService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;

    @Autowired
    UserInfo userInfo;

    @Autowired
    UserDAO userDAO;

    @Autowired
    UtilService utilService;


    final static Logger logger = LogManager.getLogger(SnProcService.class);
    long nextOpStepOrder = 0L;
    long nextOpStepOrderSub = 0L;
    
    public SnProcResponseDTO executeSnProc(SnProcRequestDTO aRequest, boolean isInsertOutbound, boolean isFromInterface) throws SQLException, Exception {
        aRequest.setPersonnelId(userDAO.getPersonnelId(userInfo.getLoginId()));
        SnProcResponseDTO responseDTO = snProcDAO.executeSnProc(aRequest, isInsertOutbound, isFromInterface);
        return responseDTO;
    }
    
    /* Unused until code above is uncommented.
    private Boolean validateSnProcData (SnProcRequestDTO aRequest) {
        if(isNull(aRequest)){
            throw new IllegalArgumentException(objToString(aRequest, SnProcRequestDTO.class));
        }
        if(isNull(snSetup)){
            throw new IllegalArgumentException(objToString(snSetup, SnSetupDTO.class));
        }
        ResultAndMessage resultPair;
        boolean result = true;
        String tempMessage = "";
        ValidationType validation;

        //Validate Work Order
        if ("V".equals(snSetup.getWoValidate()) && (
                Objects.equals(snSetup.getDfltLabelOpCode(), aRequest.getOperationCode())
                || Objects.equals(snSetup.getDfltReAsgnOpcde(), aRequest.getOperationCode()))) {
            
            validation = ValidationType.fromString(snSetup.getWoValidate());
            resultPair = validationService.validateWorkOrder(aRequest.getWorkOrder(), aRequest.getBusinessUnit(), validation);
            result = resultPair.isSuccessful && result;
            tempMessage = tempMessage + System.lineSeparator() + resultPair.message;            
        }

        //Validate part number
        validation = ValidationType.fromString(snSetup.getPnValidate());
        resultPair = validationService.validatePart(aRequest.getPartNumber(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;
        
        //Validate Operation Code
        validation = ValidationType.fromString(snSetup.getOperationValidate());
        resultPair = validationService.validateOperation(aRequest.getOperationCode(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;

        //Validate Defect Code
        validation = ValidationType.fromString(snSetup.getDefectValidate());
        resultPair = validationService.validateDefectCode("GBL", aRequest.getDefectCode(), aRequest.getBusinessUnit(), validation);
        result = resultPair.isSuccessful && result;
        tempMessage = tempMessage + System.lineSeparator() + resultPair.message;
        
        if (!result) {
           tempMessage = "Record not saved due to the following validation problems: " 
                   + System.lineSeparator() + tempMessage;
           aRequest.setMessage(tempMessage);
        }
        
        return result;        
    }
    */
    
    public BigDecimal quantityToAddOrRemoveForIp(String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit, Boolean isPass) throws Exception{
        
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
//        if(null == serialNum){// non serialzed
//            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
//            if(isPass){
//                if(snTransHist == null){
//                    //When passing first inspection, increment accepted qty by 1
//                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
//                } else {
//                    if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
//                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
//                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
//                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
//                        //When passing re inspection which is previously passed, don't do anything
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
//                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
//                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
//                        //When passing re inspection which is previously failed, increment accepted qty by 1
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
//                    } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
//                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
//
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
//                    }
//                }
//            } else {
//                if (snTransHist == null) {
//                    //When failing first inspection, don't do anything
//                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
//                } else {
//                    if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
//                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
//                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
//                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
//                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
//                        //When failing re inspection which is previously passed, decrement accepted qty by 1
//                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
//                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
//                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
//                        //When failing re inspection which is previously failed, don't do anything
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
//                    } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
//                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
//                        //When failing re inspection which is previously failed, don't do anything
//                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
//                    }
//                }
//            }
//        }

        // serialized
        SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
        if(isPass){
            if (snTransHist == null) {
                //When passing first inspection, increment accepted qty by 1
                quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
            } else {
                if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {

                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            }
        } else {
            if (snTransHist == null) {
                //When failing first inspection, don't do anything
                quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
            } else {
                if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    //When failing re inspection which is previously passed, decrement accepted qty by 1
                    quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                    //When failing re inspection which is previously failed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                }
            }
        }

        return quantityToUpdate;
    }

    public BigDecimal quantityToAddOrRemove(String workOrder, String operation, Long stepOrder, Long stepOrderSub, List<String> serialNumList, String businessUnit, Boolean isPass) throws Exception{
        
        GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(workOrder, businessUnit);
        boolean isMultiQtyWo = (gWorkOrder != null && gWorkOrder.getOrderQty().compareTo(BigDecimal.ONE) > 0);
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if(null == serialNumList  || serialNumList.isEmpty() ){// non serialzed
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if(isPass){
                if (snTransHist == null) {
                    //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                } else {
                    if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) 
                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                        //if (isMultiQtyWo) {
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        /**} else {
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }*/
                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) 
                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                        //When passing re inspection which is previously passed, don't do anything
                        //if (isMultiQtyWo) {
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        /**} else {
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }*/
                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) 
                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                        //When passing re inspection which is previously failed, increment accepted qty by 1
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) 
                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {

                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    }
                }
            } else {
                if (snTransHist == null) {
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else {
                    if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) 
                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) 
                            && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                        //When failing re inspection which is previously passed, decrement accepted qty by 1
                        quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                    } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) 
                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                        //When failing re inspection which is previously failed, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) 
                            && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                        //When failing re inspection which is previously failed, don't do anything
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    }
                }
            }
        } else {// serialized
            for(String serialNum: serialNumList){
                SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
                if(isPass) {
                    if (snTransHist == null) {
                        //When passing first inspection, increment accepted qty by 1
                        quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                    } else {
                        if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) &&
                                (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) &&
                                (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                            //When passing re inspection which is previously passed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) &&
                                (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                            //When passing re inspection which is previously failed, increment accepted qty by 1
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                                && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {

                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                        }
                    }
                } else {
                    if (snTransHist == null) {
                    //When failing first inspection, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                    } else {
                        if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) &&
                                (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                            quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                        } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) &&
                                (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                            //When failing re inspection which is previously passed, decrement accepted qty by 1
                            quantityToUpdate = quantityToUpdate.subtract(BigDecimal.ONE);
                        } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T")) &&
                                (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                            //When failing re inspection which is previously failed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) &&
                                (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                            //When failing re inspection which is previously failed, don't do anything
                            quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                        }
                    }
                }
            }
        }
        return quantityToUpdate;
    }
    
    public BigDecimal quantityToAddOrRemoveAsAcceptedOrScrap(String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit, Boolean isPass) throws Exception{
        
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if(null == serialNum  || serialNum.isEmpty() ){// non serialzed
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if (snTransHist == null){
                 //When passing first inspection, increment accepted qty by 1
                 quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
            } else {
                if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {

                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            }
        } else {// serialized
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
            if (snTransHist == null) {
                //When passing first inspection, increment accepted qty by 1
                quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
            } else {
                if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F")) &&
                        (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() == null || snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously passed, don't do anything
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ZERO);
                } else if ((snTransHist.getRetestInsp() != null && snTransHist.getRetestInsp().equalsIgnoreCase("T"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {
                    //When passing re inspection which is previously failed, increment accepted qty by 1
                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                } else if ((snTransHist.getRetestInsp() == null || snTransHist.getRetestInsp().equalsIgnoreCase("F"))
                        && (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0"))) {

                    quantityToUpdate = quantityToUpdate.add(BigDecimal.ONE);
                }
            }
        }
        return quantityToUpdate;
    }
    
    public boolean getIsReinspect(String workOrder, String operation, Long stepOrder, Long stepOrderSub, String serialNum, String businessUnit) throws Exception {
        SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistSerialized(workOrder, operation, stepOrder, stepOrderSub, serialNum, businessUnit);
        return (snTransHist != null);
    }
    
    public long getNextFailureSn(String businessUnit){
        return snProcDAO.getNextFailureSn(businessUnit);
    }

    public BaseDTO writeSnTestInspectRecord (SnTransHist snTrans, boolean isFromInterface ) throws Exception {
        if ( isNull( snTrans ) ) {
            throw new IllegalArgumentException( DebugUtility.objToString( snTrans, SnTransHist.class ) );
        }

        BaseDTO response = null;
        String businessUnit = snTrans.getBusinessUnit();

        SnProcRequestDTO snProcRequestDTO = new SnProcRequestDTO();
        boolean isReinspect = ( "T".equals( snTrans.getRetestInsp() ) || snTrans.getNcsn() != null );
        if ( !"".equals( snTrans.getSerialnum() ) ) {
            snProcRequestDTO.getSerialnum().add( snTrans.getSerialnum() );
            if ( isReinspect ) {
                isReinspect = getIsReinspect( snTrans.getWorkOrder(),
                        snTrans.getOperation(), snTrans.getStepOrder(),
                        snTrans.getStepOrderSub(), snTrans.getSerialnum(),
                        businessUnit );
            }
        }
        snProcRequestDTO.setBusinessUnit( businessUnit );
        snProcRequestDTO.setPartNumber( snTrans.getPartNumber() );
        snProcRequestDTO.setWorkOrder( snTrans.getWorkOrder() );
        snProcRequestDTO.setOperationCode( snTrans.getOperation() );
        snProcRequestDTO.setWorkCenter( snTrans.getWorkCenter() );
        snProcRequestDTO.setReinspect( isReinspect );
        snProcRequestDTO.setStepOrder( snTrans.getStepOrder() );
        snProcRequestDTO.setStepOrderSub( snTrans.getStepOrderSub() );
        if ( !isNullorEmpty(snTrans.getAccepted()) && "T".equals(snTrans.getAccepted())) {
            snProcRequestDTO.setAccepted( Boolean.TRUE );
        } else {
            snProcRequestDTO.setAccepted( Boolean.FALSE );
        }
        snProcRequestDTO.setHeatCode( snTrans.getHeatCode() );
        snProcRequestDTO.setDateCode( snTrans.getDateCode() );
        snProcRequestDTO.setLotCode( snTrans.getLotCode() );
        snProcRequestDTO.setNcQtyNc( snTrans.getDefectQty() );
        snProcRequestDTO.setNcsn(snTrans.getNcsn());
        snProcRequestDTO.setOperator( snTrans.getOperresp() );
        snProcRequestDTO.setOperationCode( snTrans.getOperation() );
        snProcRequestDTO.setWhoModified(utilService.getCurrentLoginId());
        snProcRequestDTO.setDefectQty(snTrans.getDefectQty());
        snProcRequestDTO.setDateCodeQuantity(snTrans.getDateCodeQuantity());
        snProcRequestDTO.setOperator(utilService.getCurrentLoginId());
        if("IPSCRAP".equals(snTrans.getDefectnum())) {
            snProcRequestDTO.setDefectCode(snTrans.getDefectnum());
        }
        response = executeSnProc( snProcRequestDTO, false, isFromInterface );
//        }

        /*
        Useless until above TODO is completed and code uncommented.
        if (response == null) {
            response = new BaseDTO();
        }
         */
        return response;
    }

    public BigDecimal quantityToAddOrRemoveForNonSerializedIp(String workOrder, String operation, Long stepOrder, Long stepOrderSub,
                                                              String businessUnit, Boolean isPass, String reinspectIp) throws Exception {
        BigDecimal quantityToUpdate = new BigDecimal(BigInteger.ZERO);
        if (isNullorEmpty(reinspectIp) || "F".equals(reinspectIp)) {
            quantityToUpdate = new BigDecimal(BigInteger.ONE);
        } else {
            SnTransHist snTransHist = snProcDAO.getRecentSNTransactionFromHistNonSerialized(workOrder, operation, stepOrder, stepOrderSub, businessUnit);
            if (isPass) {
                // If populated snTransHist is a placeholder for specific instruction then ignore that snTransHist and populate accepted quantity.
                if(snTransHist == null || (snTransHist.getLineQty() == null || snTransHist.getLineQty() == 0L)) {
                    //When passing first inspection, increment accepted qty by 1
                    quantityToUpdate = BigDecimal.ONE;
                } else {
                    quantityToUpdate = (snTransHist.getDefectnum() != null && !snTransHist.getDefectnum().equals("0")) ? BigDecimal.ONE : BigDecimal.ZERO;
                }
            }
        }
        return quantityToUpdate;
    }
}
