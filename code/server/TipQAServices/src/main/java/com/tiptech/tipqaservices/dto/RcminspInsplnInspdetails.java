// LINT_TAG 594F337914ABA2A2CF443F4386487BC86A03046ADA3D14D67AC533798520FEC1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;

public class RcminspInsplnInspdetails {
    private String accptLocId;
    private String accptQtyInsp;
    private String inspEmplId;
    private String mrbLocId;
    private String mrbQtyInsp;
    private String poLnNo;
    private String subLnKey;
    private EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType;
    private List<MmmsrltInvttrnlnsrltCommon> mmmsrltInvttrnlnsrltCommonList;
    private List<RcminspInsplnrejRejectioninf> rcminspInsplnrejRejectioninfList;
    private  boolean unitOfMeasure;

    public RcminspInsplnInspdetails() {
        mmmsrltInvttrnlnsrltCommonList = new ArrayList<>();
        rcminspInsplnrejRejectioninfList = new ArrayList<>();
    }

    public String getXmlString() {
        StringBuilder sb = new StringBuilder();
        sb.append(" <RCMINSP_INSPLN_INSPDETAILS keys=\"PO_LN_NO SUB_LN_KEY\" tranType=\"%transType%\">\n");
        if(!StringHelper.isNullorEmpty(accptLocId)) {
            sb.append(" <ACCPT_LOC_ID>%accptLocId%</ACCPT_LOC_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(accptQtyInsp)) {
            if(unitOfMeasure) {
                sb.append(" <ACCPT_QTY_INSP_INV>%accptQtyInsp%</ACCPT_QTY_INSP_INV>\n");
            } else {
                sb.append(" <ACCPT_QTY_INSP>%accptQtyInsp%</ACCPT_QTY_INSP>\n");
            }
        }
        if(!StringHelper.isNullorEmpty(inspEmplId)) {
            sb.append(" <INSP_EMPL_ID>%inspEmplId%</INSP_EMPL_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(mrbLocId)) {
            sb.append(" <MRB_LOC_ID>%mrbLocId%</MRB_LOC_ID>\n");
        }
        if(!StringHelper.isNullorEmpty(mrbQtyInsp)) {
            if(unitOfMeasure) {
                sb.append(" <MRB_QTY_INV>%mrbQtyInsp%</MRB_QTY_INV>\n");
            } else {
                sb.append(" <MRB_QTY_INSP>%mrbQtyInsp%</MRB_QTY_INSP>\n");
            }
        }
        if(!StringHelper.isNullorEmpty(poLnNo)) {
            sb.append(" <PO_LN_NO>%poLnNo%</PO_LN_NO>\n");
        }
        if(!StringHelper.isNullorEmpty(subLnKey)) {
            sb.append(" <SUB_LN_KEY>%subLnKey%</SUB_LN_KEY>\n");
        }

        for(MmmsrltInvttrnlnsrltCommon common: mmmsrltInvttrnlnsrltCommonList) {
            sb.append(common.getXmlString());
        }

        for(RcminspInsplnrejRejectioninf reject: rcminspInsplnrejRejectioninfList) {
            sb.append(reject.getXmlString());
        }

        sb.append(" </RCMINSP_INSPLN_INSPDETAILS>\n");

        String xmlString  = sb.toString();
        xmlString = xmlString.replaceAll("%transType%", transType.getValue());
        if(!StringHelper.isNullorEmpty(accptLocId)) {
            xmlString = xmlString.replaceAll("%accptLocId%", accptLocId);
        }
        if(!StringHelper.isNullorEmpty(accptQtyInsp)) {
            xmlString = xmlString.replaceAll("%accptQtyInsp%", accptQtyInsp);
        }
        if(!StringHelper.isNullorEmpty(inspEmplId)) {
            xmlString = xmlString.replaceAll("%inspEmplId%", inspEmplId);
        }
        if(!StringHelper.isNullorEmpty(mrbLocId)) {
            xmlString = xmlString.replaceAll("%mrbLocId%", mrbLocId);
        }
        if(!StringHelper.isNullorEmpty(mrbQtyInsp)) {
            xmlString = xmlString.replaceAll("%mrbQtyInsp%", mrbQtyInsp);
        }
        if(!StringHelper.isNullorEmpty(poLnNo)) {
            xmlString = xmlString.replaceAll("%poLnNo%", poLnNo);
        }
        if(!StringHelper.isNullorEmpty(subLnKey)) {
            xmlString = xmlString.replaceAll("%subLnKey%", subLnKey);
        }
        return xmlString;
    }
    public String getAccptLocId() {
        return accptLocId;
    }

    public void setAccptLocId(String accptLocId) {
        this.accptLocId = accptLocId;
    }

    public String getAccptQtyInsp() {
        return accptQtyInsp;
    }

    public void setAccptQtyInsp(String accptQtyInsp) {
        this.accptQtyInsp = accptQtyInsp;
    }

    public String getInspEmplId() {
        return inspEmplId;
    }

    public void setInspEmplId(String inspEmplId) {
        this.inspEmplId = inspEmplId;
    }

    public String getMrbLocId() {
        return mrbLocId;
    }

    public void setMrbLocId(String mrbLocId) {
        this.mrbLocId = mrbLocId;
    }

    public String getMrbQtyInsp() {
        return mrbQtyInsp;
    }

    public void setMrbQtyInsp(String mrbQtyInsp) {
        this.mrbQtyInsp = mrbQtyInsp;
    }

    public String getPoLnNo() {
        return poLnNo;
    }

    public void setPoLnNo(String poLnNo) {
        this.poLnNo = poLnNo;
    }

    public String getSubLnKey() {
        return subLnKey;
    }

    public void setSubLnKey(String subLnKey) {
        this.subLnKey = subLnKey;
    }

    public EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE getTransType() {
        return transType;
    }

    public void setTransType(EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE transType) {
        this.transType = transType;
    }

    public List<MmmsrltInvttrnlnsrltCommon> getMmmsrltInvttrnlnsrltCommonList() {
        return mmmsrltInvttrnlnsrltCommonList;
    }

    public void setMmmsrltInvttrnlnsrltCommonList(List<MmmsrltInvttrnlnsrltCommon> mmmsrltInvttrnlnsrltCommonList) {
        this.mmmsrltInvttrnlnsrltCommonList = mmmsrltInvttrnlnsrltCommonList;
    }

    public List<RcminspInsplnrejRejectioninf> getRcminspInsplnrejRejectioninfList() {
        return rcminspInsplnrejRejectioninfList;
    }

    public void setRcminspInsplnrejRejectioninfList(List<RcminspInsplnrejRejectioninf> rcminspInsplnrejRejectioninfList) {
        this.rcminspInsplnrejRejectioninfList = rcminspInsplnrejRejectioninfList;
    }

    public void setUnitOfMeasure(boolean unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public boolean isUnitOfMeasure() {
        return unitOfMeasure;
    }
}
