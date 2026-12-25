// Every area's Hindi dictionary, merged in web/i18n/hi.ts. One file per area keeps parallel work apart.
import { HI_APP } from './app.ts';
import { HI_CHAT } from './chat.ts';
import { HI_TOOLS } from './tools.ts';
import { HI_TODOS } from './todos.ts';
import { HI_ONBOARDING } from './onboarding.ts';
import { HI_LOGINS } from './logins.ts';
import { HI_MESSENGERS } from './messengers.ts';
import { HI_PAGES } from './pages.ts';
import { HI_SETTINGS } from './settings.ts';
import { HI_UNDO } from './undo.ts';
import { HI_SERVER } from './server.ts';
import { HI_LOAD } from './load.ts';
import { HI_SLACK } from './slack.ts';
import { HI_VOICE } from './voice.ts';
import { HI_INBOXSPLIT } from './inboxsplit.ts';
import { HI_SNIPPETS } from './snippets.ts';
import { HI_SENDTIME } from './sendtime.ts';
import { HI_INBOXCAL } from './inboxcal.ts';
import { HI_PEOPLE } from './people.ts';
import { HI_SECRETS } from './secrets.ts';
import { HI_SERVERS } from './servers.ts';
import { HI_KEYBINDINGS } from './keybindings.ts';
import { HI_SEARCH } from './search.ts';
import { HI_BOTS } from './bots.ts';
import { HI_DEMO } from './demo.ts';

export const PARTS: Record<string, Record<string, string>> = {
  app: HI_APP,
  chat: HI_CHAT,
  tools: HI_TOOLS,
  todos: HI_TODOS,
  onboarding: HI_ONBOARDING,
  logins: HI_LOGINS,
  messengers: HI_MESSENGERS,
  pages: HI_PAGES,
  settings: HI_SETTINGS,
  undo: HI_UNDO,
  server: HI_SERVER,
  load: HI_LOAD,
  slack: HI_SLACK,
  voice: HI_VOICE,
  inboxsplit: HI_INBOXSPLIT,
  snippets: HI_SNIPPETS,
  sendtime: HI_SENDTIME,
  inboxcal: HI_INBOXCAL,
  people: HI_PEOPLE,
  secrets: HI_SECRETS,
  servers: HI_SERVERS,
  keybindings: HI_KEYBINDINGS,
  search: HI_SEARCH,
  bots: HI_BOTS,
  demo: HI_DEMO,
};
