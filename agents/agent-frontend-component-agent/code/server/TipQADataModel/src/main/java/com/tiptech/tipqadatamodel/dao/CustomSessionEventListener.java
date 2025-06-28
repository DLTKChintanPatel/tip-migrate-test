// LINT_TAG CC13433E753798DFB385FFCB8F44C3C3DE2D5AACA99D983F09824714C99E00B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import org.hibernate.SessionEventListener;

/**
 *
 * @author mob
 */
public class CustomSessionEventListener implements SessionEventListener {

    @Override
    public void transactionCompletion(boolean successful) {
        System.out.println("transactionCompletion");
    }

    @Override
    public void jdbcConnectionAcquisitionStart() {
        System.out.println("jdbcConnectionAcquisitionStart");
    }

    @Override
    public void jdbcConnectionAcquisitionEnd() {
        System.out.println("jdbcConnectionAcquisitionEnd");
    }

    @Override
    public void jdbcConnectionReleaseStart() {
        System.out.println("jdbcConnectionReleaseStart");
    }

    @Override
    public void jdbcConnectionReleaseEnd() {
        System.out.println("jdbcConnectionReleaseEnd");
    }

    @Override
    public void jdbcPrepareStatementStart() {
        System.out.println("jdbcPrepareStatementStart");
    }

    @Override
    public void jdbcPrepareStatementEnd() {
        System.out.println("jdbcPrepareStatementEnd");
    }

    @Override
    public void jdbcExecuteStatementStart() {
        System.out.println("jdbcExecuteStatementStart");
    }

    @Override
    public void jdbcExecuteStatementEnd() {
        System.out.println("jdbcExecuteStatementEnd");
    }

    @Override
    public void jdbcExecuteBatchStart() {
        System.out.println("jdbcExecuteBatchStart");
    }

    @Override
    public void jdbcExecuteBatchEnd() {
        System.out.println("jdbcExecuteBatchEnd");
    }

    @Override
    public void cachePutStart() {
        System.out.println("cachePutStart");
    }

    @Override
    public void cachePutEnd() {
        System.out.println("cachePutEnd");
    }

    @Override
    public void cacheGetStart() {
        System.out.println("cacheGetStart");
    }

    @Override
    public void cacheGetEnd(boolean hit) {
        System.out.println("cacheGetEnd");
    }

    @Override
    public void flushStart() {
        System.out.println("flushStart");
    }

    @Override
    public void flushEnd(int numberOfEntities, int numberOfCollections) {
        System.out.println("flushEnd");
    }

    @Override
    public void partialFlushStart() {
        System.out.println("partialFlushStart");
    }

    @Override
    public void partialFlushEnd(int numberOfEntities, int numberOfCollections) {
        System.out.println("partialFlushEnd");
    }

    @Override
    public void dirtyCalculationStart() {
        System.out.println("dirtyCalculationStart");
    }

    @Override
    public void dirtyCalculationEnd(boolean dirty) {
        System.out.println("dirtyCalculationEnd");
    }

    @Override
    public void end() {
        System.out.println("end");
    }


}
