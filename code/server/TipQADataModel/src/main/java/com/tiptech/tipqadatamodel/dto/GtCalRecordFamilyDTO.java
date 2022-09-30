// LINT_TAG 9797385F959C20525122B0ABDE4ED0A1C92748B6B79938C9725BB668C006A839

package com.tiptech.tipqadatamodel.dto;


public class GtCalRecordFamilyDTO extends BaseDTO{
    private String toolNum;
    private Long frequency;
    private Long toolNumRev;
    private String toolFamily;
    private Long gtGoodCal;
    private Long gtBadCal;
    private Long prcntGoodFreq;
    private Long prcntBadFreq;
    private Long minFreq;
    private Long maxFreq;

    public GtCalRecordFamilyDTO() {
    }

    public GtCalRecordFamilyDTO(Object element[]) {
        int i = 0;
        this.toolNum = (String) element[i++];
        this.frequency = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.toolNumRev = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.toolFamily = (String) element[i++];
        this.gtGoodCal = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.gtBadCal = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.prcntGoodFreq = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.prcntBadFreq = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.minFreq = element[i] != null ? ((Number)element[i]).longValue() : null;
        i++;
        this.maxFreq = element[i] != null ? ((Number)element[i]).longValue() : null;
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Long getFrequency() {
        if(frequency == null) {
            frequency = 0L;
        }
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public Long getToolNumRev() {
        return toolNumRev;
    }

    public void setToolNumRev(Long toolNumRev) {
        this.toolNumRev = toolNumRev;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public Long getGtGoodCal() {
        return gtGoodCal;
    }

    public void setGtGoodCal(Long gtGoodCal) {
        this.gtGoodCal = gtGoodCal;
    }

    public Long getGtBadCal() {
        return gtBadCal;
    }

    public void setGtBadCal(Long gtBadCal) {
        this.gtBadCal = gtBadCal;
    }

    public Long getPrcntGoodFreq() {
        return prcntGoodFreq;
    }

    public void setPrcntGoodFreq(Long prcntGoodFreq) {
        this.prcntGoodFreq = prcntGoodFreq;
    }

    public Long getPrcntBadFreq() {
        return prcntBadFreq;
    }

    public void setPrcntBadFreq(Long prcntBadFreq) {
        this.prcntBadFreq = prcntBadFreq;
    }

    public Long getMinFreq() {
        if(minFreq == null){
            minFreq = 0L;
        }
        return minFreq;
    }

    public void setMinFreq(Long minFreq) {
        this.minFreq = minFreq;
    }

    public Long getMaxFreq() {
        if(maxFreq == null){
            maxFreq = 0L;
        }
        return maxFreq;
    }

    public void setMaxFreq(Long maxFreq) {
        this.maxFreq = maxFreq;
    }
}
