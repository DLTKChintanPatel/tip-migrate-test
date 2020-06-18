// LINT_TAG 472407FDAD2A9879735B9FE732E1BEBD7A9CA45C36464B26FF167EAEDEEAB7D7
package com.tiptech.tipqadatamodel.interfaces;

import java.math.BigDecimal;
import java.util.Date;

public interface CustomData {

    public long getPk();

    public String getTextValue();

    public void setTextValue(String textValue);

    public BigDecimal getNumberValue();

    public void setNumberValue(BigDecimal numberValue);

    public Date getDateValue();

    public void setDateValue(Date dateValue);

    public long getTextMtsn();

    public void setTextMtsn(long textMtsn);

    public long getAttachmentGrp();

    public void setAttachmentGrp(long attachmentGrp);

    public Date getStartTime();

    public void setStartTime(Date startTime);

    public Date getEndTime();

    public void setEndTime(Date endTime);

    public Long getElapsedTime();

    public void setElapsedTime(Long elapsedTime);

    public String getWhoModified();

    public void setWhoModified(String whoModified);

    public Date getDateModified();

    public void setDateModified(Date dateModified);

    public long getRevision();

    public void setRevision(long revision);

    public long getGUiElementsFk();

    public void setGUiElementsFk(long GUiElementsFk);

    public long getElementId();

    public void setElementId(long elementId);

    public String getScreenName();

    public void setScreenName(String screenName);

    public String getBusinessUnit();

    public void setBusinessUnit(String businessUnit);

    public long getSn();

    public void setSn(long casn);

    public String getLetter();

    public void setLetter(String caLetter);

    public Long getLine();

    public void setLine(Long caLine);
}
