import { describe, expect, it } from 'vitest';
import fr from '../../src/i18n/fr.json';
import routes from '../../specs/routes.json';
import { getToolMeta, titleCaseSlug, translate, translateList } from '../../src/i18n';
import { buildHref, buildRoutePath, parseRoutePath } from '../../src/utils/router';

describe('M11.1 interface française unique et routage par hash', () => {
  it('analyse les routes sans préfixe de langue', () => {
    expect(parseRoutePath('/')).toEqual({ kind: 'home' });
    expect(parseRoutePath('/pdf/')).toEqual({ kind: 'category', category: 'pdf' });
    expect(parseRoutePath('/tools/json-formatter/')).toEqual({
      kind: 'tool',
      slug: 'json-formatter'
    });
    expect(parseRoutePath('/settings/')).toEqual({ kind: 'settings' });
    expect(parseRoutePath('/fr/tools/json-formatter/').kind).toBe('not-found');
    expect(parseRoutePath('/inconnu/').kind).toBe('not-found');
  });

  it('construit des chemins et des liens par hash', () => {
    expect(buildRoutePath('tools/word-counter')).toBe('/tools/word-counter/');
    expect(buildHref('/tools/word-counter/')).toBe('#/tools/word-counter/');
    expect(buildHref('/')).toBe('#/');
  });

  it('traduit les clés et remplace les variables', () => {
    expect(translate('nav.home')).toBe('Accueil');
    expect(translate('pages.category.toolsCount', { count: 42 })).toBe('42 outils');
    expect(translate('cle.inexistante')).toBe('cle.inexistante');
    expect(translateList('pages.privacy.storageItems').length).toBeGreaterThan(0);
  });

  it('fournit un nom et une description français pour chaque outil du catalogue', () => {
    const slugs = (routes as string[])
      .filter((r) => r.startsWith('/tools/'))
      .map((r) => r.slice('/tools/'.length, -1));
    expect(slugs.length).toBeGreaterThan(500);
    for (const slug of slugs) {
      const meta = getToolMeta(slug);
      expect(meta.name.trim().length, slug).toBeGreaterThan(0);
      expect(meta.shortDesc.trim().length, slug).toBeGreaterThan(10);
      expect((fr.tools as Record<string, unknown>)[slug], slug).toBeDefined();
    }
  });

  it('retombe sur un titre lisible pour un slug inconnu', () => {
    expect(titleCaseSlug('json-to-csv')).toBe('JSON To CSV');
    expect(getToolMeta('outil-inconnu').name).toBe('Outil Inconnu');
  });

  it('ne contient plus aucune trace de la marque ou des liens d\'origine', () => {
    const dump = JSON.stringify(fr);
    for (const forbidden of ['Jellykit', 'jellykit', 'ToolBox', 'arorabuilds', 'wickedcroc', 'Vishal']) {
      expect(dump.includes(forbidden), forbidden).toBe(false);
    }
    expect(translate('nav.brand')).toBe('Laboratoire');
  });
});
