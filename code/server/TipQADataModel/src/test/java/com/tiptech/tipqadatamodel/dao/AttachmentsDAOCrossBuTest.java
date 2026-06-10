package com.tiptech.tipqadatamodel.dao;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;

import com.tiptech.tipqadatamodel.test.BaseDAOTest;
import org.hibernate.Session;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

/**
 * Bug 2521530 — verifies the cross-BU contract on
 * {@link AttachmentsDAO#instantiateAttachments(Session, String, String, String, long)}.
 *
 * The legacy single-BU signatures must delegate to the new (src, dest) overload with
 * src == dest so existing same-BU callers keep working. The new overload must reject
 * empty source or destination BUs to prevent silent cross-BU data leakage.
 */
@DisplayName("AttachmentsDAO cross-BU instantiateAttachments contract")
class AttachmentsDAOCrossBuTest extends BaseDAOTest {

    @Nested
    @DisplayName("legacy single-BU wrappers delegate to the cross-BU overload")
    class LegacyWrappers {

        @Test
        @DisplayName("instantiateAttachments(module, bu, grp) routes src == dest == bu")
        void legacyTwoArgWrapperDelegatesWithSrcEqualsDest() throws Exception {
            AttachmentsDAO dao = spy(new AttachmentsDAO());
            // stub the canonical method so we don't drive into real Hibernate machinery
            doReturn(42L).when(dao).instantiateAttachments(
                    any(Session.class), anyString(), anyString(), anyString(), anyLong());
            // sessionFactory is provided by BaseDAOTest — return its current session so the wrapper resolves
            org.springframework.test.util.ReflectionTestUtils.setField(dao, "sessionFactory", sessionFactory);

            long result = dao.instantiateAttachments("Ip", "LBU", 7L);

            assertThat(result).isEqualTo(42L);
            verify(dao, times(1)).instantiateAttachments(
                    eq(session), eq("Ip"), eq("LBU"), eq("LBU"), eq(7L));
        }

        @Test
        @DisplayName("instantiateAttachments(session, module, bu, grp) routes src == dest == bu")
        void legacyThreeArgWrapperDelegatesWithSrcEqualsDest() throws Exception {
            AttachmentsDAO dao = spy(new AttachmentsDAO());
            doReturn(99L).when(dao).instantiateAttachments(
                    any(Session.class), anyString(), anyString(), anyString(), anyLong());

            long result = dao.instantiateAttachments(session, "Ri", "CBU", 13L);

            assertThat(result).isEqualTo(99L);
            verify(dao, times(1)).instantiateAttachments(
                    eq(session), eq("Ri"), eq("CBU"), eq("CBU"), eq(13L));
        }
    }

    @Nested
    @DisplayName("new (src, dest) overload guards against silent BU leakage")
    class GuardRails {

        @Test
        @DisplayName("rejects null source BU")
        void rejectsNullSrc() {
            AttachmentsDAO dao = new AttachmentsDAO();
            assertThatThrownBy(() -> dao.instantiateAttachments(session, "Ip", null, "LBU", 1L))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("srcBusinessUnit");
        }

        @Test
        @DisplayName("rejects empty source BU")
        void rejectsEmptySrc() {
            AttachmentsDAO dao = new AttachmentsDAO();
            assertThatThrownBy(() -> dao.instantiateAttachments(session, "Ip", "", "LBU", 1L))
                    .isInstanceOf(IllegalArgumentException.class);
        }

        @Test
        @DisplayName("rejects null destination BU")
        void rejectsNullDest() {
            AttachmentsDAO dao = new AttachmentsDAO();
            assertThatThrownBy(() -> dao.instantiateAttachments(session, "Ip", "MBU", null, 1L))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("destBusinessUnit");
        }

        @Test
        @DisplayName("rejects empty destination BU")
        void rejectsEmptyDest() {
            AttachmentsDAO dao = new AttachmentsDAO();
            assertThatThrownBy(() -> dao.instantiateAttachments(session, "Ip", "MBU", "", 1L))
                    .isInstanceOf(IllegalArgumentException.class);
        }
    }
}
