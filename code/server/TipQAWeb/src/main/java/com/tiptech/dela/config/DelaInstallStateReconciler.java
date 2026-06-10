package com.tiptech.dela.config;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.concurrent.atomic.AtomicBoolean;

/**
 * DELA Install-State Reconciler
 *
 * Forces {@code G_SETUP.DELA_ENABLED} to match the install-time choice captured in
 * {@code dela.properties → dela.enabled}, on every server startup.
 *
 * Rationale
 * ---------
 * The TIP installer is the only supported mechanism for changing whether DELA is
 * available in this TIPQA install. When the user selects:
 *
 *   - Yes during install: the installer writes {@code dela.enabled=true} to
 *     dela.properties. This bean then sets {@code G_SETUP.DELA_ENABLED = 1} on
 *     server startup, which makes the DELA tab + chat icon visible in the UI.
 *
 *   - No during install: the installer writes {@code dela.enabled=false}. This bean
 *     sets {@code G_SETUP.DELA_ENABLED = 0}, hiding the DELA tab + icon.
 *
 * To change the state at any later point, the installer must be re-run.
 *
 * Behavior
 * --------
 *   - Runs once per Tomcat startup, after all Spring beans are wired.
 *   - Idempotent: when the column already matches the desired value, no write occurs.
 *   - Fails open: any exception is logged and the column is left unchanged so
 *     existing customers are never broken by a reconciliation error.
 *   - Transactional: column write is committed atomically.
 *
 * Note on runtime Enable/Disable
 * ------------------------------
 * The Setup tab's Enable/Disable buttons continue to write to the same column for
 * their immediate session effect. Because this reconciler runs on every Tomcat
 * startup, those runtime toggles do not persist across restarts — which is the
 * intended behavior: the installer is the source of truth for DELA availability.
 *
 * @author Ramesh Kumar S
 * @since 2026-06-04
 */
@Component
public class DelaInstallStateReconciler {

    private static final Logger logger = LoggerFactory.getLogger(DelaInstallStateReconciler.class);

    @Value("${dela.enabled:false}")
    private boolean delaEnabledFromProperties;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private org.hibernate.SessionFactory sessionFactory;

    private final AtomicBoolean reconciled = new AtomicBoolean(false);

    /**
     * Reconcile G_SETUP.DELA_ENABLED with the install-time choice captured in
     * dela.properties. Runs on application startup after Spring context is ready.
     *
     * Uses ContextRefreshedEvent (plain Spring, not Spring Boot) because TipQAWeb is
     * a plain Spring web app and ApplicationReadyEvent is not on the classpath. The
     * AtomicBoolean guard ensures we run exactly once even though ContextRefreshedEvent
     * can fire twice when there is a separate servlet WebApplicationContext.
     */
    @EventListener(ContextRefreshedEvent.class)
    @Transactional
    public void reconcileFromProperties() {
        if (!reconciled.compareAndSet(false, true)) {
            return;
        }
        try {
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
            if (gSetup == null) {
                logger.warn("G_SETUP record not found — cannot reconcile DELA_ENABLED with dela.properties");
                return;
            }

            int desired = delaEnabledFromProperties ? 1 : 0;
            Integer current = gSetup.getDelaEnabled();

            if (current != null && current == desired) {
                logger.info("G_SETUP.DELA_ENABLED already aligned with dela.properties (current={}, desired={})",
                        current, desired);
                return;
            }

            gSetup.setDelaEnabled(desired);
            org.hibernate.Session session = sessionFactory.getCurrentSession();
            gSetupDAO.saveGSetup(session, gSetup);

            logger.info("Reconciled G_SETUP.DELA_ENABLED to match dela.properties — previous={}, new={} (dela.enabled={})",
                    current, desired, delaEnabledFromProperties);

        } catch (Exception e) {
            logger.error("Failed to reconcile G_SETUP.DELA_ENABLED with dela.properties — column left unchanged. " +
                    "Existing UI behavior preserved. Error: {}", e.getMessage(), e);
        }
    }
}
