// LINT_TAG 5A58DF2F03EBAF81FF4332ACE3BF2C783DFF806D6CC1BD40EE417C09C09B5749
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

public class CaProcessReportDTO {

    private String letter;
    private CaProcessRepSectDTO sectContent1;
    private CaProcessRepSectDTO sectContent2;
    private CaProcessRepSectDTO sectContent3;
    private CaProcessRepSectDTO sectContent4;

    public CaProcessReportDTO() {
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }


    public CaProcessRepSectDTO getSectContent1() {
        return sectContent1;
    }

    public void setSectContent1(CaProcessRepSectDTO sectContent1) {
        this.sectContent1 = sectContent1;
    }

    public CaProcessRepSectDTO getSectContent2() {
        return sectContent2;
    }

    public void setSectContent2(CaProcessRepSectDTO sectContent2) {
        this.sectContent2 = sectContent2;
    }

    public CaProcessRepSectDTO getSectContent3() {
        return sectContent3;
    }

    public void setSectContent3(CaProcessRepSectDTO sectContent3) {
        this.sectContent3 = sectContent3;
    }

    public CaProcessRepSectDTO getSectContent4() {
        return sectContent4;
    }

    public void setSectContent4(CaProcessRepSectDTO sectContent4) {
        this.sectContent4 = sectContent4;
    }
}
