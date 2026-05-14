package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_GENERIC_POP8")
public class NcGenericPop8 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP8_PK")
    private long ncGenericPop8Pk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "WORK_CENTER_RESP", length = 30)
    private String workCenter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "COM_OR_MIL", length = 3)
    private String comOrMil;
    @Column(name = "EFFECTIVITY", length = 6)
    private String effectivity;
    @Column(name = "ELCTRCL_ELCTRNC", length = 10)
    private String elctrclElctrcl;
    @Column(name = "ESCAPE_TYPE", length = 3)
    private String escapeType;
    @Column(name = "INSPECTION_TYPE", length = 4)
    private String inspectionType;
    @Column(name = "NC_BAR_CODE")
    private Long ncBarCode;
    @Column(name = "OBSERVATION_CODE", length = 5)
    private String observationCode;
    @Column(name = "PICKUP_NBR", length = 7)
    private String pickupNbr;
    @Column(name = "OPTIONAL1", length = 20)
    private String optional1;
    @Column(name = "OPTIONAL2", length = 20)
    private String optional2;
    @Column(name = "PRODUCTION_ORDER", length = 20)
    private String productionOrder;
    @Column(name = "RESP_FOR_DEFECT", length = 6)
    private String respForDefect;
    @Column(name = "RESP_FOR_ESCAPE", length = 6)
    private String respForEscape;
    @Column(name = "RESPONSIBLE_QC")
    private Long responsibleQc;
    @Column(name = "REWORK_REQ", length = 1)
    private String reworkReq;
    @Column(name = "SHOP_RESP", length = 1)
    private String shopResp;

    public long getNcGenericPop8Pk() {
        return ncGenericPop8Pk;
    }

    public void setNcGenericPop8Pk(long ncGenericPop8Pk) {
        this.ncGenericPop8Pk = ncGenericPop8Pk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getComOrMil() {
        return comOrMil;
    }

    public void setComOrMil(String comOrMil) {
        this.comOrMil = comOrMil;
    }

    public String getEffectivity() {
        return effectivity;
    }

    public void setEffectivity(String effectivity) {
        this.effectivity = effectivity;
    }

    public String getElctrclElctrcl() {
        return elctrclElctrcl;
    }

    public void setElctrclElctrcl(String elctrclElctrcl) {
        this.elctrclElctrcl = elctrclElctrcl;
    }

    public String getEscapeType() {
        return escapeType;
    }

    public void setEscapeType(String escapeType) {
        this.escapeType = escapeType;
    }

    public String getInspectionType() {
        return inspectionType;
    }

    public void setInspectionType(String inspectionType) {
        this.inspectionType = inspectionType;
    }

    public Long getNcBarCode() {
        return ncBarCode;
    }

    public void setNcBarCode(Long ncBarCode) {
        this.ncBarCode = ncBarCode;
    }

    public Long getResponsibleQc() {
        return responsibleQc;
    }

    public void setResponsibleQc(Long responsibleQc) {
        this.responsibleQc = responsibleQc;
    }

    public String getObservationCode() {
        return observationCode;
    }

    public void setObservationCode(String observationCode) {
        this.observationCode = observationCode;
    }

    public String getPickupNbr() {
        return pickupNbr;
    }

    public void setPickupNbr(String pickupNbr) {
        this.pickupNbr = pickupNbr;
    }

    public String getOptional1() {
        return optional1;
    }

    public void setOptional1(String optional1) {
        this.optional1 = optional1;
    }

    public String getOptional2() {
        return optional2;
    }

    public void setOptional2(String optional2) {
        this.optional2 = optional2;
    }

    public String getProductionOrder() {
        return productionOrder;
    }

    public void setProductionOrder(String productionOrder) {
        this.productionOrder = productionOrder;
    }

    public String getRespForDefect() {
        return respForDefect;
    }

    public void setRespForDefect(String respForDefect) {
        this.respForDefect = respForDefect;
    }

    public String getRespForEscape() {
        return respForEscape;
    }

    public void setRespForEscape(String respForEscape) {
        this.respForEscape = respForEscape;
    }


    public String getReworkReq() {
        return reworkReq;
    }

    public void setReworkReq(String reworkReq) {
        this.reworkReq = reworkReq;
    }

    public String getShopResp() {
        return shopResp;
    }

    public void setShopResp(String shopResp) {
        this.shopResp = shopResp;
    }
}