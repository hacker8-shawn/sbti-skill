#!/usr/bin/env python
import argparse
import hashlib
import json
from dataclasses import dataclass
from typing import Dict, List, Tuple


@dataclass(frozen=True)
class Axis:
    positive: str
    negative: str
    positive_label: str
    negative_label: str
    positive_keywords: Dict[str, int]
    negative_keywords: Dict[str, int]


AXES: List[Axis] = [
    Axis(
        positive="S",
        negative="P",
        positive_label="收着演",
        negative_label="破防演",
        positive_keywords={
            "礼貌": 2,
            "客气": 2,
            "收到": 2,
            "先稳住": 2,
            "没事": 1,
            "忍": 1,
            "含蓄": 1,
            "装没事": 2,
            "先回复": 1,
            "场面": 1,
        },
        negative_keywords={
            "破防": 3,
            "发疯": 3,
            "爆炸": 2,
            "上头": 2,
            "炸": 1,
            "拉黑": 2,
            "崩溃": 2,
            "直接烦": 2,
            "火大": 2,
            "忍不了": 2,
        },
    ),
    Axis(
        positive="B",
        negative="J",
        positive_label="摆着活",
        negative_label="绞着活",
        positive_keywords={
            "摆烂": 3,
            "摸鱼": 2,
            "算了": 1,
            "随便": 1,
            "懒得": 2,
            "能拖就拖": 3,
            "先放着": 2,
            "佛": 1,
            "低耗": 1,
            "不想管": 2,
        },
        negative_keywords={
            "兜底": 3,
            "负责": 2,
            "较劲": 2,
            "焦虑": 2,
            "怕出错": 2,
            "硬扛": 3,
            "完美": 1,
            "熬夜": 2,
            "记账": 1,
            "自己来": 2,
        },
    ),
    Axis(
        positive="T",
        negative="D",
        positive_label="体面逃",
        negative_label="当场怼",
        positive_keywords={
            "体面": 3,
            "改天": 1,
            "回头": 1,
            "先这样": 2,
            "算了": 1,
            "晚点说": 2,
            "先忍": 2,
            "先过": 1,
            "不好意思": 1,
            "缓一下": 1,
        },
        negative_keywords={
            "直接说": 3,
            "说清楚": 2,
            "对线": 3,
            "当场": 2,
            "现在就": 2,
            "别废话": 3,
            "开怼": 3,
            "正面刚": 3,
            "摊开": 1,
            "指出": 1,
        },
    ),
    Axis(
        positive="I",
        negative="O",
        positive_label="已读隐身",
        negative_label="输出过载",
        positive_keywords={
            "已读": 2,
            "消失": 2,
            "失联": 3,
            "静音": 2,
            "不回": 2,
            "下线": 2,
            "隐身": 3,
            "关机": 2,
            "冷处理": 1,
            "自己待着": 1,
        },
        negative_keywords={
            "输出": 3,
            "复盘": 2,
            "小作文": 3,
            "长文": 2,
            "语音": 1,
            "解释": 2,
            "连发": 2,
            "倾诉": 1,
            "一直说": 2,
            "八条": 3,
        },
    ),
]

TYPE_CATALOG: Dict[str, Tuple[str, str]] = {
    "SBTI": ("礼貌摆烂隐身型", "表面情绪稳定，实际已经静音全世界。"),
    "SBTO": ("礼貌摆烂嘴替型", "当面一切都好，回头小作文起飞。"),
    "SBDI": ("礼貌摆烂反击型", "平时不说，一说就把旧账也带上。"),
    "SBDO": ("礼貌摆烂直播型", "先给台阶，台阶没用就开始输出。"),
    "SJTI": ("体面兜底隐身型", "先把场面救完，再一个人消失回血。"),
    "SJTO": ("体面兜底复盘型", "一边兜底一边复盘，越复盘越想辞职。"),
    "SJDI": ("忍到记账型", "当下不炸，脑内已经给每个人记了一页。"),
    "SJDO": ("温和对线型", "语气客气，内容一点都不软。"),
    "PBTI": ("破防摸鱼失联型", "情绪先炸一下，然后光速下线。"),
    "PBTO": ("破防吐槽扩音器", "一边摆烂一边输出，旁观者都能听懂委屈。"),
    "PBDI": ("爆完就消失型", "当场起火，转头人间蒸发。"),
    "PBDO": ("公开处刑型", "情绪上来了，连空气都要知道你不爽。"),
    "PJTI": ("焦虑硬扛失联型", "什么都想扛，扛到电量归零。"),
    "PJTO": ("焦虑硬扛嘴替型", "明明很累，但还是忍不住解释到天亮。"),
    "PJDI": ("记仇反杀型", "忍耐有限，一旦越界就精准回击。"),
    "PJDO": ("全自动开战型", "你还在热身，TA 已经打到加时赛。"),
}

TRAITS: Dict[str, str] = {
    "S": "先稳住场面，再偷偷内耗",
    "P": "情绪上来得快，脸上很难装没事",
    "B": "会主动降能耗，能不卷就不卷",
    "J": "容易顺手兜底，把别人的坑也背上",
    "T": "先保体面，给彼此留个台阶",
    "D": "容忍不了反复横跳，倾向当场说明白",
    "I": "需要下线回血，不高兴时会先消失",
    "O": "不说完不舒服，容易进入连续输出模式",
}


def read_text(args: argparse.Namespace) -> str:
    if args.text:
        return args.text
    if args.file:
        with open(args.file, "r", encoding="utf-8") as handle:
            return handle.read()
    import sys

    return sys.stdin.read()


def normalized(text: str) -> str:
    return text.lower().replace("\r\n", "\n")


def keyword_score(text: str, keywords: Dict[str, int]) -> Tuple[int, List[str]]:
    score = 0
    hits: List[Tuple[int, str]] = []
    for keyword, weight in keywords.items():
        count = text.count(keyword.lower())
        if count:
            score += count * weight
            hits.append((count * weight, keyword))
    hits.sort(reverse=True)
    return score, [keyword for _, keyword in hits[:3]]


def tie_breaker(text: str, axis: Axis) -> str:
    digest = hashlib.sha1(f"{text}|{axis.positive}|{axis.negative}".encode("utf-8")).hexdigest()
    return axis.positive if int(digest[:2], 16) % 2 == 0 else axis.negative


def detect_type(text: str) -> Tuple[str, List[Dict[str, object]]]:
    normalized_text = normalized(text)
    letters: List[str] = []
    evidence: List[Dict[str, object]] = []

    extra_output_bias = normalized_text.count("。") + (normalized_text.count("！") + normalized_text.count("!")) // 2
    extra_silence_bias = normalized_text.count("...") + normalized_text.count("算了")

    for index, axis in enumerate(AXES):
        positive_score, positive_hits = keyword_score(normalized_text, axis.positive_keywords)
        negative_score, negative_hits = keyword_score(normalized_text, axis.negative_keywords)

        if index == 3:
            negative_score += extra_output_bias
            positive_score += extra_silence_bias

        if positive_score > negative_score:
            chosen = axis.positive
        elif negative_score > positive_score:
            chosen = axis.negative
        else:
            chosen = tie_breaker(normalized_text, axis)

        letters.append(chosen)
        evidence.append(
            {
                "axis": f"{axis.positive}/{axis.negative}",
                "chosen": chosen,
                "positive_score": positive_score,
                "negative_score": negative_score,
                "positive_hits": positive_hits,
                "negative_hits": negative_hits,
            }
        )

    return "".join(letters), evidence


def build_trigger(type_code: str) -> str:
    parts: List[str] = []
    parts.append("模糊需求和反复改口" if type_code[2] == "D" else "不得不维持体面的场面")
    parts.append("被默认兜底" if type_code[1] == "J" else "临下班突然加活")
    parts.append("消息轰炸" if type_code[3] == "I" else "明明已经讲完还要继续解释")
    return "、".join(parts)


def build_cooldown(type_code: str) -> str:
    moves: List[str] = []
    moves.append("先把事实写成两句" if type_code[0] == "S" else "先离线十分钟再回话")
    moves.append("只接自己该接的部分" if type_code[1] == "J" else "先把能耗降下来")
    moves.append("留一句书面确认" if type_code[2] == "T" else "把底线一次说清")
    moves.append("回完就下线" if type_code[3] == "I" else "控制在三句内输出")
    return "，".join(moves)


def build_post(channel: str, subject: str, type_code: str, alias: str, one_liner: str, traits: List[str], trigger: str, cooldown_move: str) -> str:
    if channel == "xiaohongshu":
        return (
            f"测出来{subject}是 {type_code} {alias}。\n"
            f"一句话就是：{one_liner}\n\n"
            f"最像的三个点：{traits[0]}、{traits[1]}、{traits[2]}。\n"
            f"最容易破防的场景：{trigger}。\n"
            f"经典反应：{cooldown_move}。\n\n"
            "仅供娱乐，但真的很像。评论区报一下你们的类型。"
        )
    if channel == "weibo":
        return (
            f"测完{subject}是 {type_code}，{one_liner} "
            f"主打一个{traits[0]}、{traits[1]}、{traits[2]}。"
            " 仅供娱乐，但怎么这么像。#SBTI# #人格测试#"
        )
    if channel == "douyin":
        return (
            f"我最近测了个很离谱的 SBTI，{subject}居然是 {type_code}。\n"
            f"翻译成人话就是：{one_liner}\n"
            f"最典的三个动作：{traits[0]}、{traits[1]}、{traits[2]}。\n"
            f"最容易炸的点：{trigger}。\n"
            "这不是心理学，这是社交工伤统计。"
        )
    return ""


def build_result(subject: str, type_code: str, evidence: List[Dict[str, object]], channel: str) -> Dict[str, object]:
    alias, one_liner = TYPE_CATALOG[type_code]
    traits = [TRAITS[letter] for letter in type_code]
    trigger = build_trigger(type_code)
    cooldown_move = build_cooldown(type_code)
    result = {
        "subject": subject,
        "type_code": type_code,
        "alias": alias,
        "one_liner": one_liner,
        "traits": traits[:3],
        "extra_trait": traits[3],
        "trigger": trigger,
        "cooldown_move": cooldown_move,
        "evidence": evidence,
        "disclaimer": "仅供娱乐，不是心理诊断。",
    }
    if channel != "none":
        result["post"] = build_post(
            channel=channel,
            subject=subject,
            type_code=type_code,
            alias=alias,
            one_liner=one_liner,
            traits=traits[:3],
            trigger=trigger,
            cooldown_move=cooldown_move,
        )
    return result


def render_markdown(result: Dict[str, object]) -> str:
    evidence_lines: List[str] = []
    for item in result["evidence"]:
        primary = item["axis"].split("/")[0]
        hits = item["positive_hits"] if item["chosen"] == primary else item["negative_hits"]
        if hits:
            evidence_lines.append(f"- `{item['axis']}` 命中：{', '.join(hits)}")
    if not evidence_lines:
        evidence_lines.append("- 素材线索不多，结果里包含了稳定的哈希兜底。")

    lines = [
        f"{result['subject']} 的 SBTI 结果：`{result['type_code']}` {result['alias']}",
        f"一句话：{result['one_liner']}",
        "",
        "特征：",
        f"1. {result['traits'][0]}",
        f"2. {result['traits'][1]}",
        f"3. {result['traits'][2]}",
        f"补充：{result['extra_trait']}",
        f"最容易触发：{result['trigger']}",
        f"缓冲动作：{result['cooldown_move']}",
        "",
        "判型线索：",
        *evidence_lines,
        "",
        result["disclaimer"],
    ]
    if "post" in result:
        lines.extend(["", "平台文案：", result["post"]])
    return "\n".join(lines)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Generate a satirical SBTI-style result from free-form text.")
    parser.add_argument("--text", help="Free-form answers, chat logs, or a short persona description.")
    parser.add_argument("--file", help="UTF-8 text file to analyze.")
    parser.add_argument("--subject", default="你", help="Who the result is about, e.g. 你 / TA / 这个同事")
    parser.add_argument(
        "--channel",
        default="none",
        choices=["none", "xiaohongshu", "weibo", "douyin"],
        help="Generate an extra post-ready block for a specific platform.",
    )
    parser.add_argument(
        "--format",
        default="markdown",
        choices=["markdown", "json"],
        help="Output format.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    text = read_text(args).strip()
    if not text:
        raise SystemExit("No input text provided. Use --text, --file, or stdin.")

    type_code, evidence = detect_type(text)
    result = build_result(subject=args.subject, type_code=type_code, evidence=evidence, channel=args.channel)

    if args.format == "json":
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(render_markdown(result))


if __name__ == "__main__":
    main()
