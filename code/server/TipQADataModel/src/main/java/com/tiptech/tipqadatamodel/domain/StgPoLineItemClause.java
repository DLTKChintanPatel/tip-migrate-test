// LINT_TAG 3D6F11AAC7A7844D8AFAE5256EF7CF56C071533317D79D9E8F5A035F4D1AB595

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "STG_PO_LINE_ITEM_CLAUSE")
public class StgPoLineItemClause extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PO_LINE_ITEM_CLAUSE_ID")
    private long poLineItemClauseId;
    @Column(name = "PO_NUMBER", nullable = false, length = 20)
    private String poNumber;
    @Column(name = "PO_LINE", nullable = false)
    private long poLine;
    @Column(name = "CLAUSE_CODE", length = 20)
    private String clauseCode;
    @Column(name = "CLAUSE_DESC", length = 100)
    private String clauseDesc;
    @Column(name = "CLAUSE_MTSN")
    private Long clauseMtsn;
    @Column(name = "RELEASE_NUM", nullable = false)
    private long releaseNum;
    @Column(name = "SHIPMENT_NUM", nullable = false)
    private long shipmentNum;

    public long getPoLineItemClauseId() {
      return poLineItemClauseId;
    }

    public void setPoLineItemClauseId(long poLineItemClauseId) {
      this.poLineItemClauseId = poLineItemClauseId;
    }

    public String getPoNumber() {
        return poNumber;
      }

      public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
      }

      public long getPoLine() {
        return poLine;
      }

      public void setPoLine(long poLine) {
        this.poLine = poLine;
      }

      public String getClauseCode() {
        return clauseCode;
      }

      public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
      }

      public String getClauseDesc() {
        return clauseDesc;
      }

      public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
      }

      public Long getClauseMtsn() {
        return clauseMtsn;
      }

      public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
      }

      public long getReleaseNum() {
        return releaseNum;
      }

      public void setReleaseNum(long releaseNum) {
        this.releaseNum = releaseNum;
      }

      public long getShipmentNum() {
        return shipmentNum;
      }

      public void setShipmentNum(long shipmentNum) {
        this.shipmentNum = shipmentNum;
      }

    @Override
    public String toString() {
        return "StgPoLineItemClause{" +
                "poLineItemClauseId=" + poLineItemClauseId +
                ", poNumber='" + poNumber + '\'' +
                ", poLine=" + poLine +
                ", clauseCode='" + clauseCode + '\'' +
                ", clauseDesc='" + clauseDesc + '\'' +
                ", clauseMtsn=" + clauseMtsn +
                ", releaseNum=" + releaseNum +
                ", shipmentNum=" + shipmentNum +
                '}';
    }
}