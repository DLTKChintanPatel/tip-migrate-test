// LINT_TAG AB0919E7584B5F498430C7D196FD88BB20D7A6C55ECA0318E29FF60566ACA8CD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class RcminspInsphdrQcinspections {
    private String inspId;
    private String inspDate;
    private String recptId;
    private String whseId;
    private EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType;
    private RcminspInsplnInspdetails rcminspInsplnInspdetails;

    public String getXmlString() {
        StringBuilder sb = new StringBuilder();
        sb.append("<RCMINSP_INSPHDR_QCINSPECTIONS keys=\"INSP_ID\" tranType=\"%transType%\">\n");
        if(!StringHelper.isNullorEmpty(inspId)) {
            sb.append("        <INSP_ID>%inspId%</INSP_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(inspDate)) {
            sb.append("        <INSP_DT>%inspDate%</INSP_DT>\n");
        }
        if(!StringHelper.isNullorEmpty(recptId)) {
            sb.append("        <RECPT_ID>%recptId%</RECPT_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(whseId)) {
            sb.append("        <WHSE_ID>%whseId%</WHSE_ID>\n");
        }
        if(rcminspInsplnInspdetails != null) {
            sb.append(rcminspInsplnInspdetails.getXmlString());
        }
        sb.append("</RCMINSP_INSPHDR_QCINSPECTIONS>\n");

        String xmlString  = sb.toString();
        xmlString = xmlString.replaceAll("%transType%", transType.getValue());
        if(!StringHelper.isNullorEmpty(inspId)) {
            xmlString = xmlString.replaceAll("%inspId%", inspId);
        }
        if(!StringHelper.isNullorEmpty(inspDate)) {
            xmlString = xmlString.replaceAll("%inspDate%", inspDate);
        }
        if(!StringHelper.isNullorEmpty(recptId)) {
            xmlString = xmlString.replaceAll("%recptId%", recptId);
        }
        if(!StringHelper.isNullorEmpty(whseId)) {
            xmlString = xmlString.replaceAll("%whseId%", whseId);
        }
        return xmlString;
    }

    public String getInspId() {
        return inspId;
    }

    public void setInspId(String inspId) {
        this.inspId = inspId;
    }

    public String getInspDate() {
        return inspDate;
    }

    public void setInspDate(String inspDate) {
        this.inspDate = inspDate;
    }

    public String getRecptId() {
        return recptId;
    }

    public void setRecptId(String recptId) {
        this.recptId = recptId;
    }

    public String getWhseId() {
        return whseId;
    }

    public void setWhseId(String whseId) {
        this.whseId = whseId;
    }

    public EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE getTransType() {
        return transType;
    }

    public void setTransType(EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType) {
        this.transType = transType;
    }

    public RcminspInsplnInspdetails getRcminspInsplnInspdetails() {
        return rcminspInsplnInspdetails;
    }

    public void setRcminspInsplnInspdetails(RcminspInsplnInspdetails rcminspInsplnInspdetails) {
        this.rcminspInsplnInspdetails = rcminspInsplnInspdetails;
    }
}
