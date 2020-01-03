// LINT_TAG D80C120341E35F546D6C9284DE979CBAC567039E8A17B5A3F9D2F17C6737AE28
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;

public class GtRRReportTableDTO {
    private String name;
    private BigDecimal test1;
    private BigDecimal test2;
    private BigDecimal test3;
    private BigDecimal test4;
    private BigDecimal test5;
    private BigDecimal test6;
    private BigDecimal test7;
    private BigDecimal test8;
    private BigDecimal test9;
    private BigDecimal test10;
    private BigDecimal xbar;
    private Boolean showXbar = true;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getTest1() {
        return test1;
    }

    public void setTest1(BigDecimal test1) {
        this.test1 = test1;
    }

    public BigDecimal getTest2() {
        return test2;
    }

    public void setTest2(BigDecimal test2) {
        this.test2 = test2;
    }

    public BigDecimal getTest3() {
        return test3;
    }

    public void setTest3(BigDecimal test3) {
        this.test3 = test3;
    }

    public BigDecimal getTest4() {
        return test4;
    }

    public void setTest4(BigDecimal test4) {
        this.test4 = test4;
    }

    public BigDecimal getTest5() {
        return test5;
    }

    public void setTest5(BigDecimal test5) {
        this.test5 = test5;
    }

    public BigDecimal getTest6() {
        return test6;
    }

    public void setTest6(BigDecimal test6) {
        this.test6 = test6;
    }

    public BigDecimal getTest7() {
        return test7;
    }

    public void setTest7(BigDecimal test7) {
        this.test7 = test7;
    }

    public BigDecimal getTest8() {
        return test8;
    }

    public void setTest8(BigDecimal test8) {
        this.test8 = test8;
    }

    public BigDecimal getTest9() {
        return test9;
    }

    public void setTest9(BigDecimal test9) {
        this.test9 = test9;
    }

    public BigDecimal getTest10() {
        return test10;
    }

    public void setTest10(BigDecimal test10) {
        this.test10 = test10;
    }

    public BigDecimal getXbar() {
        return xbar;
    }

    public void setXbar(BigDecimal xbar) {
        this.xbar = xbar;
    }

    public Boolean getShowXbar() {
        return showXbar;
    }

    public void setShowXbar(Boolean showXbar) {
        this.showXbar = showXbar;
    }
    
    public BigDecimal getTestValueByIndex(int index) {
        switch (index) {
            case 1:
                return getTest1();
            case 2:
                return getTest2();
            case 3:
                return getTest3();
            case 4:
                return getTest4();
            case 5:
                return getTest5();
            case 6:
                return getTest6();
            case 7:
                return getTest7();
            case 8:
                return getTest8();
            case 9:
                return getTest9();
            case 10:
                return getTest10();
            default:
                return null;
        }
    }
}
