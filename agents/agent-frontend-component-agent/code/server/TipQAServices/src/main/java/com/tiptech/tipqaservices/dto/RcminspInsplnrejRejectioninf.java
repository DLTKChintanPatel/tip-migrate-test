// LINT_TAG EC0AE2E15EE3109C9A69378577295879F9F7E03C0060A417F59C5BD74E7DB181
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;

public class RcminspInsplnrejRejectioninf {
    private String rcminspInsplnrejRejectioninfRejQty;
    private String sOpRejDispnCd;
    private String sRejDispnCd;
    private String rejLocId;
    private String rejRsnCd;
    private String scrpRsnCd;
    private EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transTypeMergeInsert;
    private BigDecimal quantity;

    public String getXmlString() {
        StringBuilder sb = new StringBuilder();
        //sb.append(" <RCMINSP_INSPLNREJ_REJECTIONINF keys=\"REJ_LOC_ID REJ_RSN_CD S_REJ_DISPN_CD\" tranType=\"MERGE\">\n");
        sb.append(" <RCMINSP_INSPLNREJ_REJECTIONINF keys=\"REJ_LOC_ID REJ_RSN_CD S_REJ_DISPN_CD\" tranType=\"%transTypeMergeInsert%\">\n");

        if(!StringHelper.isNullorEmpty(sOpRejDispnCd)){
            sb.append(" <S_OP_REJ_DISPN_CD>%sOpRejDispnCd%</S_OP_REJ_DISPN_CD>\n");
        }
        if(!StringHelper.isNullorEmpty(sRejDispnCd)){
            sb.append(" <S_REJ_DISPN_CD>%sRejDispnCd%</S_REJ_DISPN_CD>\n");
        }
        sb.append(" <RCMINSP_INSPLNREJ_REJECTIONINF_REJ_QTY_INV>%rcminspInsplnrejRejectioninfRejQty%</RCMINSP_INSPLNREJ_REJECTIONINF_REJ_QTY_INV>\n");
        if(!StringHelper.isNullorEmpty(rejLocId)){
            sb.append(" <REJ_LOC_ID>%rejLocId%</REJ_LOC_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(rejRsnCd)){
            sb.append(" <REJ_RSN_CD>%rejRsnCd%</REJ_RSN_CD>\n");
        }
        if(!StringHelper.isNullorEmpty(scrpRsnCd)){
            sb.append(" <SCRP_RSN_CD>%scrpRsnCd%</SCRP_RSN_CD>\n");
        }
        sb.append(" </RCMINSP_INSPLNREJ_REJECTIONINF>\n");
        String xmlString  = sb.toString();
        xmlString = xmlString.replaceAll("%transTypeMergeInsert%", transTypeMergeInsert.getValue());
        if(!StringHelper.isNullorEmpty(rcminspInsplnrejRejectioninfRejQty)) {
            xmlString = xmlString.replaceAll("%rcminspInsplnrejRejectioninfRejQty%", rcminspInsplnrejRejectioninfRejQty);
        }
        if(!StringHelper.isNullorEmpty(sOpRejDispnCd)) {
            xmlString = xmlString.replaceAll("%sOpRejDispnCd%", sOpRejDispnCd);
        }
        if(!StringHelper.isNullorEmpty(sRejDispnCd)) {
            xmlString = xmlString.replaceAll("%sRejDispnCd%", sRejDispnCd);
        }
        if(!StringHelper.isNullorEmpty(rejLocId)) {
            xmlString = xmlString.replaceAll("%rejLocId%", rejLocId);
        }
        if(!StringHelper.isNullorEmpty(rejRsnCd)) {
            xmlString = xmlString.replaceAll("%rejRsnCd%", rejRsnCd);
        }
        if(!StringHelper.isNullorEmpty(scrpRsnCd)) {
            xmlString = xmlString.replaceAll("%scrpRsnCd%", scrpRsnCd);
        }
        return xmlString;
    }

    public String getRcminspInsplnrejRejectioninfRejQty() {
        return rcminspInsplnrejRejectioninfRejQty;
    }

    public void setRcminspInsplnrejRejectioninfRejQty(String rcminspInsplnrejRejectioninfRejQty) {
        this.rcminspInsplnrejRejectioninfRejQty = rcminspInsplnrejRejectioninfRejQty;
    }

    public String getsOpRejDispnCd() {
        return sOpRejDispnCd;
    }

    public void setsOpRejDispnCd(String sOpRejDispnCd) {
        this.sOpRejDispnCd = sOpRejDispnCd;
    }

    public String getsRejDispnCd() {
        return sRejDispnCd;
    }

    public void setsRejDispnCd(String sRejDispnCd) {
        this.sRejDispnCd = sRejDispnCd;
    }

    public String getRejLocId() {
        return rejLocId;
    }

    public void setRejLocId(String rejLocId) {
        this.rejLocId = rejLocId;
    }

    public String getRejRsnCd() {
        return rejRsnCd;
    }

    public void setRejRsnCd(String rejRsnCd) {
        this.rejRsnCd = rejRsnCd;
    }

    public String getScrpRsnCd() {
        return scrpRsnCd;
    }

    public void setScrpRsnCd(String scrpRsnCd) {
        this.scrpRsnCd = scrpRsnCd;
    }

    public EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE getTransTypeMergeInsert() {
        return transTypeMergeInsert;
    }

    public void setTransTypeMergeInsert(EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType) {
        this.transTypeMergeInsert = transType;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }
}
