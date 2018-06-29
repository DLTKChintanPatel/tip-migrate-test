// LINT_TAG B9D42EC57A9403572D0EC09BB85925C1890CAA1DA25E1C21AF6732EAEB49E51B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author avmin
 */
public class SerialDTO extends BaseDTO{
    private String serialNum;
    private String mrpStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTransact;
    private Long ipTransactSn;
    private Long childNcsn;
    private String childNcsnStatus;
    private long ipTransactPk;
    private long ipsn;
    private String partNumber;
    private String RStatus;
    private String whoResp;
    private String businessUnit;
    private String uidConfirmed;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    private BigDecimal quantity;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String configCreated;

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public Date getDateTransact() {
        return dateTransact;
    }

    public void setDateTransact(Date dateTransact) {
        this.dateTransact = dateTransact;
    }

    public Long getIpTransactSn() {
        return ipTransactSn;
    }

    public void setIpTransactSn(Long ipTransactSn) {
        this.ipTransactSn = ipTransactSn;
    }
    
    public Long getChildNcsn() {
        return childNcsn;
    }
    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }
    
    public String getChildNcsnStatus() {
        return childNcsnStatus;
    }
    
    public void setChildNcsnStatus(String childNcsnStatus) {
        this.childNcsnStatus = childNcsnStatus;
    }

    public long getIpTransactPk() {
        return ipTransactPk;
    }

    public void setIpTransactPk(long ipTransactPk) {
        this.ipTransactPk = ipTransactPk;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getConfigCreated() {
        return configCreated;
    }

    public void setConfigCreated(String configCreated) {
        this.configCreated = configCreated;
    }
    
}
