/* Sudoku: privacy policy and terms of service. Drafts, to be checked before publishing.
   The privacy policy covers the email form on the /join page (closed test on Google Play). */
window.LEGAL_DOC = {
  privacy: {
    it: {
      description: 'Informativa sulla privacy di Sudoku, per iOS, Android e web.',
      updated: 'Ultimo aggiornamento: 28 novembre 2026',
      intro: ['Questa informativa descrive come Sudoku tratta i dati personali, nell’app per iOS e Android, nella versione web e nella pagina di iscrizione al test chiuso.'],
      sections: [
        { title: 'In breve', blocks: ['Sudoku non ha account e non raccoglie dati di gioco su un server. Fa eccezione un solo caso: se lasci la tua email per partecipare al test chiuso su Google Play, quell’indirizzo viene conservato in un database privato per aggiungerti alla lista dei tester.'] },
        { title: 'Chi siamo', blocks: ['Sudoku è sviluppato e pubblicato da Elisa Genesio, sviluppatrice indipendente. Titolare del trattamento per la lista dei tester è la stessa persona. Contatto: egenesio@proton.me.'] },
        { title: 'Dati salvati sul dispositivo', blocks: [
          'Per funzionare, il gioco salva in locale la partita in corso e quelle giocate, le statistiche (per esempio partite vinte e tempi migliori) e le impostazioni (aspetto, lingua, vibrazione).',
          'Questi dati non lasciano il dispositivo e non li ricevo. Nella versione web sono nella memoria locale del browser. Vengono cancellati disinstallando l’app o cancellando i dati del sito o dell’app.'
        ] },
        { title: 'Iscrizione al test chiuso', blocks: [
          'Se lasci il tuo indirizzo email nella pagina sudoku.egenesio.com/join, lo uso solo per aggiungerti alla lista dei tester del test chiuso dell’app Android su Google Play e per inviarti il link di invito.',
          'L’indirizzo è conservato in un database privato, gestito con il servizio Supabase. Non viene condiviso con altri né usato per pubblicità.',
          'Conserviamo l’indirizzo fino alla fine del test chiuso o fino alla tua richiesta di cancellazione. Puoi chiedere la cancellazione in qualsiasi momento scrivendo a egenesio@proton.me. La base giuridica è il tuo consenso, che puoi revocare in ogni momento.'
        ] },
        { title: 'Esportazione dei progressi', blocks: ['L’app permette di esportare i progressi come file. Si apre la condivisione di sistema e scegli tu dove inviarlo. Il file è gestito dall’app o dal servizio che scegli, secondo la sua informativa. L’app non lo carica da sola.'] },
        { title: 'Permessi', blocks: [
          ['**Internet**: usato per aprire i link esterni descritti sotto e per l’iscrizione al test. Il gioco funziona offline.', '**Vibrazione** (Android): per il feedback tattile, disattivabile nelle impostazioni.']
        ] },
        { title: 'Link esterni', blocks: ['Il gioco contiene link facoltativi al mio sito (egenesio.com), al codice sorgente su GitHub e alla mia pagina Ko-fi. Si aprono nel browser solo se li tocchi. Quei siti hanno le proprie informative.'] },
        { title: 'Sito e store', blocks: ['Questo sito è ospitato su GitHub Pages: GitHub può registrare dati tecnici delle richieste, come l’indirizzo IP, secondo la propria informativa. L’app è distribuita tramite Apple App Store e Google Play, che possono raccogliere dati su download e prestazioni secondo le proprie informative.'] },
        { title: 'Minori', blocks: ['Il gioco è adatto a tutte le età. Il modulo del test chiuso è pensato per chi ha un account Google e ne ha titolo secondo le regole di Google.'] },
        { title: 'Modifiche', blocks: ['Se l’informativa cambia, la nuova versione sarà pubblicata su questa pagina con una nuova data.'] },
        { title: 'Contatti', blocks: ['Domande su questa informativa o richieste di cancellazione? Scrivi a egenesio@proton.me.'] }
      ]
    },
    en: {
      description: 'Privacy policy for Sudoku, for iOS, Android and the web.',
      updated: 'Last updated: 28 November 2026',
      intro: ['This policy describes how Sudoku handles personal data, in the iOS and Android apps, in the web version and on the closed-test sign-up page.'],
      sections: [
        { title: 'In short', blocks: ['Sudoku has no accounts and does not collect game data on a server. There is one exception: if you leave your email to join the closed test on Google Play, that address is kept in a private database so you can be added to the tester list.'] },
        { title: 'Who we are', blocks: ['Sudoku is developed and published by Elisa Genesio, an independent developer. The same person is the data controller for the tester list. Contact: egenesio@proton.me.'] },
        { title: 'Data stored on your device', blocks: [
          'To work, the game saves locally your current and past games, your statistics (for example games won and best times) and your settings (appearance, language, haptic feedback).',
          'This data never leaves your device and I have no access to it. In the web version it is kept in the browser’s local storage. It is deleted when you uninstall the app or clear the site or app data.'
        ] },
        { title: 'Joining the closed test', blocks: [
          'If you leave your email address on sudoku.egenesio.com/join, I use it only to add you to the tester list for the Android closed test on Google Play, and to send you the invitation link.',
          'The address is kept in a private database run with the Supabase service. It is not shared with anyone else and not used for advertising.',
          'I keep the address until the closed test ends or until you ask me to delete it. You can ask at any time by writing to egenesio@proton.me. The legal basis is your consent, which you can withdraw at any time.'
        ] },
        { title: 'Exporting your progress', blocks: ['The app lets you export your progress as a file. The system share sheet opens and you choose where it goes. The file is handled by the app or service you choose, under its own policy. The app does not upload it by itself.'] },
        { title: 'Permissions', blocks: [
          ['**Internet**: used to open the external links below and for the test sign-up. The game works offline.', '**Vibration** (Android): for haptic feedback, which you can turn off in Settings.']
        ] },
        { title: 'External links', blocks: ['The game contains optional links to my website (egenesio.com), the source code on GitHub and my Ko-fi page. They open in a browser only when you tap them. Those sites have their own privacy policies.'] },
        { title: 'This site and the stores', blocks: ['This site is hosted on GitHub Pages. GitHub may record technical request data, such as your IP address, under its own privacy statement. The app is distributed through the Apple App Store and Google Play, which may collect download and performance data under their own policies.'] },
        { title: 'Children', blocks: ['The game is suitable for all ages. The closed-test form is meant for people who have a Google account and are allowed to have one under Google’s rules.'] },
        { title: 'Changes', blocks: ['If this policy changes, the new version will be published on this page with a new date.'] },
        { title: 'Contact', blocks: ['Questions about this policy or requests to delete your address? Write to egenesio@proton.me.'] }
      ]
    }
  },
  terms: {
    it: {
      description: 'Condizioni d’uso di Sudoku.',
      updated: 'Ultimo aggiornamento: 28 novembre 2026',
      intro: ['Queste condizioni regolano l’uso di Sudoku, nell’app per iOS e Android, nella versione web e nel test chiuso.'],
      sections: [
        { title: 'Accettazione', blocks: ['Usando Sudoku accetti queste condizioni. Se non sei d’accordo, non usare il gioco.'] },
        { title: 'Uso consentito', blocks: ['Il gioco è gratuito e puoi usarlo per il tuo uso personale. Non usarlo per attività illecite e non tentare di comprometterne il funzionamento.'] },
        { title: 'Codice sorgente', blocks: ['Il codice è pubblicato su GitHub con licenza MIT. Per il codice si applica quella licenza, che prevale su queste condizioni.'] },
        { title: 'Test chiuso', blocks: ['Partecipare al test chiuso su Google Play è volontario e può terminare in qualsiasi momento. Non c’è alcuna garanzia che l’app venga pubblicata sullo store.'] },
        { title: 'Store', blocks: ['Se scarichi l’app da App Store o Google Play, si applicano anche le condizioni di quegli store.'] },
        { title: 'Sostegno volontario', blocks: ['Il link a Ko-fi è un sostegno volontario e facoltativo.'] },
        { title: 'Garanzie e responsabilità', blocks: ['Il gioco è fornito così com’è, senza garanzie. Nei limiti consentiti dalla legge non rispondo dei danni derivanti dall’uso dell’app.'] },
        { title: 'Modifiche', blocks: ['Queste condizioni possono cambiare. La data in alto indica l’ultima versione.'] },
        { title: 'Legge applicabile', blocks: ['Queste condizioni sono regolate dalla legge italiana. Restano validi i diritti che la legge del tuo paese di residenza ti riconosce come consumatore.'] },
        { title: 'Contatti', blocks: ['Domande? Scrivi a egenesio@proton.me.'] }
      ]
    },
    en: {
      description: 'Terms of use for Sudoku.',
      updated: 'Last updated: 28 November 2026',
      intro: ['These terms govern the use of Sudoku, in the iOS and Android apps, in the web version and in the closed test.'],
      sections: [
        { title: 'Acceptance', blocks: ['By using Sudoku you accept these terms. If you do not agree, do not use the game.'] },
        { title: 'Permitted use', blocks: ['The game is free and you may use it for personal purposes. Do not use it for unlawful activity or try to disrupt how it works.'] },
        { title: 'Source code', blocks: ['The code is published on GitHub under the MIT licence. That licence applies to the code and takes precedence over these terms.'] },
        { title: 'Closed test', blocks: ['Joining the closed test on Google Play is voluntary and can end at any time. There is no guarantee that the app will be published on the store.'] },
        { title: 'Stores', blocks: ['If you download the app from the App Store or Google Play, their terms also apply.'] },
        { title: 'Voluntary support', blocks: ['The Ko-fi link is an optional, voluntary way to support the project.'] },
        { title: 'Warranty and liability', blocks: ['The game is provided as is, without warranties. To the extent the law allows, I am not liable for damage arising from using the app.'] },
        { title: 'Changes', blocks: ['These terms may change. The date at the top shows the latest version.'] },
        { title: 'Governing law', blocks: ['These terms are governed by Italian law. Consumers keep the rights that the law of their country of residence gives them.'] },
        { title: 'Contact', blocks: ['Questions? Write to egenesio@proton.me.'] }
      ]
    }
  }
};
