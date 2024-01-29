package com.tiptech.tipqadatamodel.domain.facade;

import java.math.BigDecimal;
import java.util.Date;

public interface IpCriteriaIntfc extends CriteriaIntfc {

    public String getApprovalGroup();

    public void setApprovalGroup(String approvalGroup);

    public String getValidateAlphanumVal();

    public void setValidateAlphanumVal(String validate);

    public String getAlphaNumericTarget();

    public void setAlphaNumericTarget(String alphaNumericTarget);
}
