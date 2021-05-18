//package com.tiptech.tipqaservices.dto;
//
//import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
//import com.tiptech.tipqadatamodel.dto.RequestDTO;
//import com.tiptech.tipqadatamodel.dto.SFEDashboardUnassignedOperationsDataDTO;
//import org.apache.commons.lang3.StringUtils;
//
//import java.util.List;
//
//public class SFEDashboardSaveOperatorRequestDTO extends RequestDTO {
//
//    private List<SFEDashboardUnassignedOperationsDataDTO> operatorData;
//
//
//    public SFEDashboardSaveOperatorRequestDTO() {
//    }
//
//    public List<SFEDashboardUnassignedOperationsDataDTO> getOperatorData() {
//        return operatorData;
//    }
//
//    public void setOperatorData(List<SFEDashboardUnassignedOperationsDataDTO> operatorData) {
//        this.operatorData = operatorData;
//    }
//
//    @Override
//    protected StringBuffer validateMsg() {
//        StringBuffer message = null;
//        if(StringUtils.isEmpty(loginid)) {
//            message = addMessage(message, "\nUser Id : ");
//            message.append(loginid);
//        }
//        return message;
//    }
//
//}
