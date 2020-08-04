// LINT_TAG B4E3857D475EFF4710374A4090316BC3EA39E0AC9E7A3CEB39B2626D1EF9254E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GHostTransactStatus;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;

public class MmmsrltInvttrnlnsrltCommon {
    private String subKey;
    private String trnQty;
    private String lotId;
    private String mmmsrltInvttrnlnsrltCommonAccptQty;
    private String mmmsrltInvttrnlnsrltCommonMrbQty;
    private String rejectionDisposition;
    private String rejectionLocation;
    private String rejectionQty;
    private String rejectionReason;
    private String serialId;
    private String shelfLifeExpDt;
    private EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType;
    private GHostTransactStatus ghtStatus;

    public MmmsrltInvttrnlnsrltCommon() {
        this.subKey = "0";
    }

    public String getXmlString() {
        StringBuilder sb = new StringBuilder();
        sb.append("<MMMSRLT_INVTTRNLNSRLT_COMMON keys=\"SUB_KEY\" tranType=\"%transType%\">\n");
        if(!StringHelper.isNullorEmpty(subKey)){
            sb.append("                <SUB_KEY>%subKey%</SUB_KEY>\n");
        }
        if(!StringHelper.isNullorEmpty(trnQty)){
            sb.append("                <TRN_QTY>%trnQty%</TRN_QTY>\n");
        }
        if((!StringHelper.isNullorEmpty(lotId)) && lotId.trim().length() > 0) {
            sb.append("                <LOT_ID>%lotId%</LOT_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(mmmsrltInvttrnlnsrltCommonAccptQty)){
            sb.append("                <MMMSRLT_INVTTRNLNSRLT_COMMON_ACCPT_QTY>%mmmsrltInvttrnlnsrltCommonAccptQty%</MMMSRLT_INVTTRNLNSRLT_COMMON_ACCPT_QTY>\n");
        }
        if(!StringHelper.isNullorEmpty(mmmsrltInvttrnlnsrltCommonMrbQty)){
            sb.append("                <MMMSRLT_INVTTRNLNSRLT_COMMON_MRB_QTY>%mmmsrltInvttrnlnsrltCommonMrbQty%</MMMSRLT_INVTTRNLNSRLT_COMMON_MRB_QTY>\n");
        }
        if(!StringHelper.isNullorEmpty(rejectionDisposition)){
            sb.append("                <REJECTION_DISPOSITION>%rejectionDisposition%</REJECTION_DISPOSITION>\n");
        }
        if(!StringHelper.isNullorEmpty(rejectionLocation)){
            sb.append("                <REJECTION_LOCATION>%rejectionLocation%</REJECTION_LOCATION>\n");
        }
        if(!StringHelper.isNullorEmpty(rejectionQty)){
            sb.append("                <REJECTION_QTY>%rejectionQty%</REJECTION_QTY>\n");
        }
        if(!StringHelper.isNullorEmpty(rejectionReason)){
            sb.append("                <REJECTION_REASON>%rejectionReason%</REJECTION_REASON>\n");
        }
        if(!StringHelper.isNullorEmpty(serialId)){
            sb.append("                <SERIAL_ID>%serialId%</SERIAL_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(shelfLifeExpDt)){
            sb.append("                <SHELF_LIFE_EXP_DT>%shelfLifeExpDt%</SHELF_LIFE_EXP_DT>\n");
        }
        sb.append("            </MMMSRLT_INVTTRNLNSRLT_COMMON>\n");
        String xmlString  = sb.toString();
        xmlString = xmlString.replaceAll("%transType%", transType.getValue());
        if(!StringHelper.isNullorEmpty(subKey)) {
            xmlString = xmlString.replaceAll("%subKey%", subKey);
        }
        if(!StringHelper.isNullorEmpty(trnQty)) {
            xmlString = xmlString.replaceAll("%trnQty%", trnQty);
        }
        if((!StringHelper.isNullorEmpty(lotId)) && lotId.trim().length() > 0) {
            xmlString = xmlString.replaceAll("%lotId%", lotId);
        }
        if(!StringHelper.isNullorEmpty(mmmsrltInvttrnlnsrltCommonAccptQty)) {
            xmlString = xmlString.replaceAll("%mmmsrltInvttrnlnsrltCommonAccptQty%", mmmsrltInvttrnlnsrltCommonAccptQty);
        }
        if(!StringHelper.isNullorEmpty(mmmsrltInvttrnlnsrltCommonMrbQty)) {
            xmlString = xmlString.replaceAll("%mmmsrltInvttrnlnsrltCommonMrbQty%", mmmsrltInvttrnlnsrltCommonMrbQty);
        }
        if(!StringHelper.isNullorEmpty(rejectionDisposition)) {
            xmlString = xmlString.replaceAll("%rejectionDisposition%", rejectionDisposition);
        }
        if(!StringHelper.isNullorEmpty(rejectionLocation)) {
            xmlString = xmlString.replaceAll("%rejectionLocation%", rejectionLocation);
        }
        if(!StringHelper.isNullorEmpty(rejectionQty)) {
            xmlString = xmlString.replaceAll("%rejectionQty%", rejectionQty);
        }
        if(!StringHelper.isNullorEmpty(rejectionReason)) {
            xmlString = xmlString.replaceAll("%rejectionReason%", rejectionReason);
        }
        if(!StringHelper.isNullorEmpty(serialId)) {
            xmlString = xmlString.replaceAll("%serialId%", serialId);
        }
        if(!StringHelper.isNullorEmpty(shelfLifeExpDt)) {
            xmlString = xmlString.replaceAll("%shelfLifeExpDt%", shelfLifeExpDt);
        }
        return xmlString;
    }

    public String getSubKey() {
        return subKey;
    }

    public void setSubKey(String subKey) {
        this.subKey = subKey;
    }

    public String getTrnQty() {
        return trnQty;
    }

    public void setTrnQty(String trnQty) {
        this.trnQty = trnQty;
    }

    public String getLotId() {
        return lotId;
    }

    public void setLotId(String lotId) {
        this.lotId = lotId;
    }

    public String getMmmsrltInvttrnlnsrltCommonAccptQty() {
        return mmmsrltInvttrnlnsrltCommonAccptQty;
    }

    public void setMmmsrltInvttrnlnsrltCommonAccptQty(String mmmsrltInvttrnlnsrltCommonAccptQty) {
        this.mmmsrltInvttrnlnsrltCommonAccptQty = mmmsrltInvttrnlnsrltCommonAccptQty;
    }

    public String getMmmsrltInvttrnlnsrltCommonMrbQty() {
        return mmmsrltInvttrnlnsrltCommonMrbQty;
    }

    public void setMmmsrltInvttrnlnsrltCommonMrbQty(String mmmsrltInvttrnlnsrltCommonMrbQty) {
        this.mmmsrltInvttrnlnsrltCommonMrbQty = mmmsrltInvttrnlnsrltCommonMrbQty;
    }

    public String getRejectionDisposition() {
        return rejectionDisposition;
    }

    public void setRejectionDisposition(String rejectionDisposition) {
        this.rejectionDisposition = rejectionDisposition;
    }

    public String getRejectionLocation() {
        return rejectionLocation;
    }

    public void setRejectionLocation(String rejectionLocation) {
        this.rejectionLocation = rejectionLocation;
    }

    public String getRejectionQty() {
        return rejectionQty;
    }

    public void setRejectionQty(String rejectionQty) {
        this.rejectionQty = rejectionQty;
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE getTransType() {
        return transType;
    }

    public void setTransType(EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType) {
        this.transType = transType;
    }

    public String getSerialId() {
        return serialId;
    }

    public void setSerialId(String serialId) {
        this.serialId = serialId;
    }

    public String getShelfLifeExpDt() {
        return shelfLifeExpDt;
    }

    public void setShelfLifeExpDt(String shelfLifeExpDt) {
        this.shelfLifeExpDt = shelfLifeExpDt;
    }

    public GHostTransactStatus getGhtStatus() {
        return ghtStatus;
    }

    public void setGhtStatus(GHostTransactStatus ghtStatus) {
        this.ghtStatus = ghtStatus;
    }
}
