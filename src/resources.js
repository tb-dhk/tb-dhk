import { wordFromSecond, SITELEN_PONA } from './tools.js'

export const resources = {
  en: {
    translation: { 
      greeting: ["hi, i'm ", "."],
      longerGreeting: ["hi, my name is joshua, but you can call me ", "."],
      name: timePassed => wordFromSecond(["shua", "tbdhk"], timePassed, 3000),
      aboutme: "about me",
      about: [
        ["i'm currently a high school student living in _. i study _, as well as math, physics and economics.", ["Singapore", "computing"]],
        ["i have just finished my _ and am applying for university in _.", ["a-levels", "the UK"]],
        ["i spend a lot of time _ and working on my own projects, some of which you can see below.", ["programming"]],
        ["i used to learn natlangs, but i've realised that _ and _ are much more suited to my interests.", ["toki pona", "tokiponidos"]],
        ["i have many other hobbies, such as playing the piano, singing, street dance and crochet. i also write and produce my own music.", []],
      ],
      subdomains: [
        { domain: "matrix", description: "my personal blog. i write about my thoughts as well as document development and other things here." },
        { domain: "wakalito", description: "learn the wakalito input method for toki pona!" }
      ],
      talk: "talk to me in ",
      language: timePassed => wordFromSecond(["english", "mandarin", "korean", "toki pona"], timePassed, 4000),
      tabs: ["home", "about me", "matrix", "wakalito", "contact"],
      sitelangs: ["english", "toki pona"],
      sikepona: ["prev", "sike pona", "next"]
    }
  },
  tp: {
    translation: { 
      greeting: ["󱥬󱤀󱦜󱤴󱤑", ""],
      longerGreeting: ["󱥬󱤀󱦜󱤴󱤑", ""],
      name: timePassed => ("󱦐" + wordFromSecond(["󱥤󱦜󱥴󱦜", "󱥚󱥯󱥷󱤅"], timePassed, 3000, SITELEN_PONA) + "󱦑"),
      aboutme: "󱥄󱤖󱥡󱤉󱤴",
      about: [
        ["󱤴󱤑󱥍󱦗󱤖󱦕󱥡󱦘󱤬󱤰_󱦜󱤴󱤖󱦕󱥡󱤉_󱤉󱤿󱥡󱤽󱤉󱤿󱥡󱥩󱤉󱤿󱥡󱤋", ["󱦐󱥝󱦝󱤖󱦜󱥔󱦜󱦑", "󱤿󱥡󱥍󱦗󱤎󱦕󱤽󱦘"]],
        ["󱤴󱥐_ 󱤡󱤴󱤃󱤖󱦖󱥡󱤬󱤰_", ["󱥱󱥡󱥣", "󱦐󱤌󱥁󱤧󱤍󱦑"]],
        ["󱥫󱤼󱤡󱤴󱥉󱤉_󱦜󱥞󱤘󱤮󱤉󱥆󱤼󱤬󱤪󱥁", ["󱤎󱥝󱥍󱦗󱤎󱦕󱤽󱦘"]],
        ["󱥫󱥶󱤡󱤴󱤖󱦕󱥡󱤉󱥬󱥍󱦗󱥉󱤂󱦘󱦜󱥨󱥫󱥝󱤡󱤴󱤖󱦕󱥡󱤉_󱤉_", ["󱥬󱦖󱥔", "󱥬󱦕󱤚󱥍󱦗󱥬󱦖󱥔󱦘"]],
        ["󱥹󱤡󱤴󱤕󱦖󱤻󱤙󱥰󱤧󱤕󱦕󱤻󱤙󱤎󱤧󱥉󱤉󱤕󱦕󱤻󱥝󱤧󱥩󱤻󱤧󱥉󱤉󱤥󱤙󱥊", []]
      ],
      subdomains: [
        { domain: "matrix", description: "󱥁󱤧󱤪󱤴󱦜󱤴󱤪󱤉󱥎󱤴󱤉󱤿󱥉󱤉󱤆󱤼󱤬󱥁" },
        { domain: "wakalito", description: "󱥄󱤖󱦕󱥡󱤉󱤿󱥠󱦐󱦗󱥴󱦜󱤖󱦜󱤧󱦜󱥭󱦜󱦑" }
      ],
      talk: "󱥄󱥬󱥩󱤴󱤙󱥬",
      language: timePassed => wordFromSecond(["󱦐󱤌󱥁󱤧󱤍󱦑", "󱦐󱥕󱦜󱥭󱦜󱦆󱥴󱦜󱦑", "󱦐󱤀󱦆󱦈󱦝󱦑", "󱥔"], timePassed, 6000, SITELEN_PONA),
      tabs: ["󱥇", "󱥄󱤖󱥡󱤉󱤴", "󱤪󱤴", "󱤿󱥠󱦐󱦗󱥴󱦜󱤖󱦜󱤧󱦜󱥭󱦜󱦑", "󱥄󱥬󱥩󱤴"],
      sitelangs: ["󱥬󱦐󱤌󱥁󱤧󱤍󱦑", "󱥬󱦕󱥔"],
      sikepona: ["󱥒", "󱥜󱥔", "󱥒"]
    }
  }
}
