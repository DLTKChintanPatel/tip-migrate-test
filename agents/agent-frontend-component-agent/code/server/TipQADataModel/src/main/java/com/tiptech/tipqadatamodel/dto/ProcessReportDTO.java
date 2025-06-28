// LINT_TAG 5A58DF2F03EBAF81FF4332ACE3BF2C783DFF806D6CC1BD40EE417C09C09B5749
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ProcessReportDTO {

    private String letter;
    private ProcessRepSectDTO sectContent1;
    private ProcessRepSectDTO sectContent2;
    private ProcessRepSectDTO sectContent3;
    private ProcessRepSectDTO sectContent4;
    private List<PopupReportDTO> popupList;
    private ProcessRepSectDTO sectContent5;


    public ProcessReportDTO() {
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public ProcessRepSectDTO getSectContent1() {
        return sectContent1;
    }

    public void setSectContent1(ProcessRepSectDTO sectContent1) {
        this.sectContent1 = sectContent1;
    }

    public ProcessRepSectDTO getSectContent2() {
        return sectContent2;
    }

    public void setSectContent2(ProcessRepSectDTO sectContent2) {
        this.sectContent2 = sectContent2;
    }

    public ProcessRepSectDTO getSectContent3() {
        return sectContent3;
    }

    public void setSectContent3(ProcessRepSectDTO sectContent3) {
        this.sectContent3 = sectContent3;
    }

    public ProcessRepSectDTO getSectContent4() {
        return sectContent4;
    }

    public void setSectContent4(ProcessRepSectDTO sectContent4) {
        this.sectContent4 = sectContent4;
    }

    public ProcessRepSectDTO getSectContent5() {
        return sectContent5;
    }
    public List<PopupReportDTO> getPopupList() {
        return popupList;
    }

    public void setSectContent5(ProcessRepSectDTO sectContent5) {
        this.sectContent5 = sectContent5;
    }
    public void setPopupList(List<PopupReportDTO> popupList) {
        this.popupList = popupList;
    }
}
