// LINT_TAG 6411AD7196CD28BD87C1149922A5B2093014D2D4CBA0B5509836C7EC6C7C3DFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

/**
 *
 * @author tab
 */
public class NcLetterLineNumberComparator {
    public int compare(String ncLetter1, long lineNumber1, String ncLetter2, long lineNumber2) {
        if(ncLetter2 == null) {
            if(ncLetter1 == null) {
                return 0;
            } else {
                return 1;
            }
        } else if(ncLetter1 == null) {
            return -1;
        }
        if(ncLetter2.length() == 0) {
            if(ncLetter1.length() == 0) {
                return 0;
            } else {
                return 1;
            }
        } else if(ncLetter1.length() == 0) {
            return  -1;
        }
        int comparison = ncLetter1.compareTo(ncLetter2);
        if(comparison != 0) {
            return comparison;
        }
        return ((Long)lineNumber1).compareTo((Long)lineNumber2);
    }

}
