package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class IPInstructionsListResponseDTO extends BaseDTO{
    
    static public class InstructionsTextResponse {
        private String critType;
        private long critSN;
        private String critCode;
        private long critRev;
        private String businessUnit;        
        private String text;
        private String memoHtml;

        public String getCritType() {
            return critType;
        }

        public void setCritType(String critType) {
            this.critType = critType;
        }

        public long getCritSN() {
            return critSN;
        }

        public void setCritSN(long critSN) {
            this.critSN = critSN;
        }

        public String getCritCode() {
            return critCode;
        }

        public void setCritCode(String critCode) {
            this.critCode = critCode;
        }

        public long getCritRev() {
            return critRev;
        }

        public void setCritRev(long critRev) {
            this.critRev = critRev;
        }

        public String getBusinessUnit() {
            return businessUnit;
        }

        public void setBusinessUnit(String businessUnit) {
            this.businessUnit = businessUnit;
        }

        public String getText() {
            return text;
        }

        public void setText(String text) {
            this.text = text;
        }

        public String getMemoHtml() {
            return memoHtml;
        }

        public void setMemoHtml(String memoHtml) {
            this.memoHtml = memoHtml;
        }
   
    }
    
    private List<InstructionsTextResponse> instructions;

    public List<InstructionsTextResponse> getInstructions() {
        return instructions;
    }

    public void setInstructions(List<InstructionsTextResponse> instructions) {
        this.instructions = instructions;
    }
}
