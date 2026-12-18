---
title: My 2nd place solution to the Google WAXAL ASR Challenge
date: 2026-12-18 01:00:00 +0100
categories: [competition]
tags: [speech-recognition, asr, lingala, shona, waxal, ctc]
description: The system, the results on new speakers, and one trick that should not have worked.
image:
  path: /images/blog/img_waxal/fig1_system.png
  alt: The system, from twelve checkpoints to one transcript per clip.
lang: en
---

In August 2026 I ranked 2nd out of 239 teams in the Google WAXAL ASR Challenge and won the Best African Participant award. We had to build speech recognition for Lingala, Shona and Luganda (I do not speak any of them). In this post I explain how my system works, and what I found a few months later when I tested it again.

If you want the details, read the [technical report](/files/waxal_technical_report.pdf). The code is on [GitHub](https://github.com/anyantudre/google-waxal-asr-challenge-solution), the models are on [Hugging Face](https://huggingface.co/anyantudre/waxal-asr-challenge-models), and the competition page is on [Zindi](https://zindi.world/competitions/google-waxal-asr-challenge).

## The challenge

The organisers gave 892 audio clips and nothing else, not even the language of each clip. So I first ran two language identification models from Meta's MMS project ([Pratap et al., 2023](https://arxiv.org/abs/2305.13516)) on all of them: [mms-lid-4017](https://huggingface.co/facebook/mms-lid-4017), which knows 4,017 languages, and [mms-lid-256](https://huggingface.co/facebook/mms-lid-256). They agree: about half of the clips are in Lingala, half in Shona, and there is almost no Luganda. Then I looked at the score. It counts capitals and punctuation, so the models had to learn to write them.

## The system

Each clip is transcribed by twelve models. Ten are w2v-BERT 2.0 models that I trained with CTC, the two others are Whisper models. Some of them are decoded more than once, which makes 43 transcripts per clip. Then, the transcripts vote on every character, and since I do seven different votes I get seven candidates. I keep the one that is closest to all the other transcripts.

![The system, from twelve checkpoints to one transcript per clip](/images/blog/img_waxal/fig1_system.png)

Listen to this Shona clip from WAXAL (`sna_99828`). The speaker says weTwitter. All four models write it wrong, but not at the same letter, and this is why the vote finds the right word.

<audio controls src="/files/audio/waxal_sna_99828.mp3"></audio>

| | Transcript |
|---|---|
| Reference | Mufananidzo **weTwitter** iyo inova soshari medhiya inoshandiswa nevanhu ... |
| Seed 43 | Mufananidzo **wetwitter** iyo inova Social midia inoshandiswa nevanhu ... |
| Seed 44 | Mufananidzo **weTuitter** iyo inova sociar Media inoshandiswa navanhu ... |
| Joint model | Mufananidzo **weTwiter** iyo inova sotial midia inoshandiswa navanhu ... |
| Shona specialist | Mufananidzo **weTwiter** iyo inova sociar midia inoshandiswa navanhu ... |
| Vote | Mufananidzo **weTwitter** iyo inova social midia inoshandiswa navanhu ... |

![The vote on one word](/images/blog/img_waxal/fig4_vote.png)

The vote is not perfect. In the same sentence it still writes "social midia" where the reference has "soshari medhiya".

## The trick that should not have worked

During the competition my models seemed to skip words. A CTC model can output a blank token that means "nothing here", so I made this token less likely to push the models to write more, and my leaderboard score went up. A few months later I tried the same thing on 1,137 labelled clips, from speakers the models had never heard, and the error went from 0.264 to 0.313 (vote of four systems, lower is better). Lingala is the language that gets worse. I still do not know why it worked on the leaderboard.

![Error against the blank penalty](/images/blog/img_waxal/fig6_penalty.png)

## What holds

What worked best on new speakers is also the simplest system I have: one model per language. Each one is trained on WAXAL and on the AfriVoice corpus, and then one last epoch on WAXAL alone. This last epoch looks like a detail, but in Shona the share of sentences that end with a punctuation mark goes from 8% to 100%.

## If I had to do it again

First, I would test each decoding trick on labelled speech before trusting the leaderboard. I would also use more model families, like the first team did. And I would work on the spaces in Lingala, because 26% of the word boundaries of the corpus also exist in joined form (na moni and namoni for example).

The audio clip comes from the WAXAL dataset. The Shona recordings were collected by Digital Umuganda and are shared under CC-BY-SA 4.0.
