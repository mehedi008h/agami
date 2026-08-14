"use client";

import {
    ArrowDownLeft,
    ArrowUpRight,
    CalendarDays,
    Download,
    MoreHorizontal,
    Plus,
    Search,
    SlidersHorizontal,
    TrendingUp,
    Wallet,
} from "lucide-react";
import { useState } from "react";

type TransactionType = "income" | "expense";

type Transaction = {
    id: number;
    description: string;
    member: string;
    initials: string;
    date: string;
    type: TransactionType;
    amount: number;
    category: string;
};

const transactions: Transaction[] = [
    {
        id: 1,
        description: "Monthly Contribution",
        member: "Rahim",
        initials: "RH",
        date: "Aug 14, 2026",
        type: "income",
        amount: 1000,
        category: "Contribution",
    },
    {
        id: 2,
        description: "Office Rent",
        member: "Group Fund",
        initials: "GF",
        date: "Aug 13, 2026",
        type: "expense",
        amount: 5000,
        category: "Office",
    },
    {
        id: 3,
        description: "Monthly Contribution",
        member: "Karim",
        initials: "KR",
        date: "Aug 12, 2026",
        type: "income",
        amount: 1000,
        category: "Contribution",
    },
    {
        id: 4,
        description: "Group Dinner",
        member: "Group Fund",
        initials: "GF",
        date: "Aug 10, 2026",
        type: "expense",
        amount: 2500,
        category: "Entertainment",
    },
    {
        id: 5,
        description: "Monthly Contribution",
        member: "Hasan",
        initials: "HS",
        date: "Aug 08, 2026",
        type: "income",
        amount: 1000,
        category: "Contribution",
    },
    {
        id: 6,
        description: "Monthly Contribution",
        member: "Sakib",
        initials: "SK",
        date: "Aug 07, 2026",
        type: "income",
        amount: 1000,
        category: "Contribution",
    },
];

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-BD", {
        style: "currency",
        currency: "BDT",
        maximumFractionDigits: 0,
    }).format(amount);

const TransactionPage = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<"all" | TransactionType>("all");

    const income = transactions
        .filter((item) => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter((item) => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const balance = income - expense;

    const filteredTransactions = transactions.filter((item) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            item.description.toLowerCase().includes(searchValue) ||
            item.member.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue);

        const matchesFilter = filter === "all" || item.type === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <main className="min-h-screen w-full overflow-x-hidden p-3 sm:p-5 md:p-6 lg:p-8">
            {/* =====================================================
          HEADER
      ====================================================== */}
            <div className="mb-6 flex flex-col gap-5 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />

                        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-gray-400 sm:text-xs">
                            Fund Management
                        </span>
                    </div>

                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                        Transactions
                    </h1>

                    <p className="mt-2 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm">
                        Keep track of every contribution, expense and movement
                        in your group fund.
                    </p>
                </div>

                {/* Header buttons */}
                <div className="flex w-full gap-2 sm:w-auto">
                    <button
                        className="
              flex flex-1 items-center justify-center
              gap-2 rounded-xl border border-gray-200
              bg-white px-3 py-2.5 text-xs font-medium
              text-gray-700 shadow-sm transition
              hover:bg-gray-50
              sm:flex-none sm:px-4 sm:text-sm
            "
                    >
                        <Download size={16} />
                        <span>Export</span>
                    </button>

                    <button
                        className="
              flex flex-1 items-center justify-center
              gap-2 rounded-xl bg-gray-900
              px-3 py-2.5 text-xs font-medium
              text-white shadow-sm transition
              hover:bg-gray-800
              sm:flex-none sm:px-4 sm:text-sm
            "
                    >
                        <Plus size={16} />
                        <span>Add Transaction</span>
                    </button>
                </div>
            </div>

            {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                {/* Balance */}
                <div className="relative min-h-[180px] overflow-hidden rounded-2xl bg-gray-900 p-5 text-white shadow-sm sm:rounded-3xl sm:p-6">
                    <div className="relative z-10">
                        <div className="flex items-start justify-between">
                            <div className="min-w-0">
                                <p className="text-xs text-gray-400 sm:text-sm">
                                    Available Balance
                                </p>

                                <p className="mt-2 truncate text-2xl font-semibold tracking-tight sm:text-3xl">
                                    {formatCurrency(balance)}
                                </p>
                            </div>

                            <div className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 sm:h-11 sm:w-11 sm:rounded-2xl">
                                <Wallet size={19} />
                            </div>
                        </div>

                        <div className="mt-7 flex items-center gap-2 text-xs sm:mt-8 sm:text-sm">
                            <span className="flex items-center gap-1 rounded-full bg-green-400/10 px-2 py-1 text-green-400">
                                <TrendingUp size={13} />
                                12.8%
                            </span>

                            <span className="text-gray-500">vs last month</span>
                        </div>
                    </div>

                    <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border-[22px] border-white/5" />

                    <div className="absolute -bottom-20 right-10 h-36 w-36 rounded-full border-[18px] border-white/5" />
                </div>

                {/* Income */}
                <div className="min-h-[180px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs text-gray-400 sm:text-sm">
                                Total Contributions
                            </p>

                            <h2 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
                                {formatCurrency(income)}
                            </h2>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 sm:h-11 sm:w-11 sm:rounded-2xl">
                            <ArrowDownLeft
                                size={19}
                                className="text-emerald-600"
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between sm:mt-7">
                        <div className="flex -space-x-2">
                            {["RH", "KR", "HS", "SK"].map((avatar) => (
                                <div
                                    key={avatar}
                                    className="
                    flex h-7 w-7 items-center
                    justify-center rounded-full
                    border-2 border-white
                    bg-gray-100 text-[9px]
                    font-semibold text-gray-600
                    sm:h-8 sm:w-8 sm:text-[10px]
                  "
                                >
                                    {avatar}
                                </div>
                            ))}
                        </div>

                        <span className="text-[11px] text-gray-400 sm:text-xs">
                            12 members
                        </span>
                    </div>
                </div>

                {/* Expense */}
                <div className="min-h-[180px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs text-gray-400 sm:text-sm">
                                Total Expenses
                            </p>

                            <h2 className="mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
                                {formatCurrency(expense)}
                            </h2>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 sm:h-11 sm:w-11 sm:rounded-2xl">
                            <ArrowUpRight size={19} className="text-red-500" />
                        </div>
                    </div>

                    <div className="mt-6 sm:mt-7">
                        <div className="mb-2 flex justify-between text-[11px] sm:text-xs">
                            <span className="text-gray-400">Spending</span>

                            <span className="font-medium text-gray-700">
                                {Math.round((expense / income) * 100)}%
                            </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 sm:h-2">
                            <div
                                className="h-full rounded-full bg-red-400"
                                style={{
                                    width: `${Math.min(
                                        (expense / income) * 100,
                                        100,
                                    )}%`,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* =====================================================
          TRANSACTION SECTION
      ====================================================== */}
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm sm:rounded-3xl">
                {/* Section Header */}
                <div className="border-b border-gray-100 p-4 sm:p-5 md:p-6">
                    <div className="flex flex-col gap-4">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
                                Recent Transactions
                            </h2>

                            <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
                                All your latest fund activities
                            </p>
                        </div>

                        {/* Filters */}
                        <div className="flex flex-col gap-2 sm:flex-row">
                            {/* Search */}
                            <div className="flex h-10 min-w-0 flex-1 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition focus-within:border-gray-300 focus-within:bg-white">
                                <Search
                                    size={16}
                                    className="shrink-0 text-gray-400"
                                />

                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search transactions..."
                                    className="
                    min-w-0 flex-1 bg-transparent
                    px-2 text-xs outline-none
                    placeholder:text-gray-400
                    sm:text-sm
                  "
                                />
                            </div>

                            {/* Filter buttons */}
                            <div className="flex h-10 shrink-0 rounded-xl border border-gray-200 bg-white p-1">
                                {[
                                    ["all", "All"],
                                    ["income", "Income"],
                                    ["expense", "Expense"],
                                ].map(([value, label]) => (
                                    <button
                                        key={value}
                                        onClick={() =>
                                            setFilter(
                                                value as
                                                    | "all"
                                                    | TransactionType,
                                            )
                                        }
                                        className={`
                      flex-1 rounded-lg px-3
                      text-[11px] font-medium
                      transition sm:flex-none sm:text-xs
                      ${
                          filter === value
                              ? "bg-gray-900 text-white"
                              : "text-gray-500 hover:bg-gray-50"
                      }
                    `}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>

                            {/* Filter */}
                            <button
                                className="
                  flex h-10 shrink-0
                  items-center justify-center
                  gap-2 rounded-xl
                  border border-gray-200 px-3
                  text-xs text-gray-500
                  hover:bg-gray-50
                  sm:text-sm
                "
                            >
                                <SlidersHorizontal size={15} />
                                <span>Filter</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* =================================================
            MOBILE CARD VIEW
        ================================================== */}
                <div className="block md:hidden">
                    {filteredTransactions.map((transaction) => {
                        const isIncome = transaction.type === "income";

                        return (
                            <div
                                key={transaction.id}
                                className="
                  border-b border-gray-100
                  p-4 last:border-0
                  active:bg-gray-50
                "
                            >
                                <div className="flex items-start justify-between gap-3">
                                    {/* Left */}
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div
                                            className={`
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-xl
                        ${
                            isIncome
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-red-50 text-red-500"
                        }
                      `}
                                        >
                                            {isIncome ? (
                                                <ArrowDownLeft size={18} />
                                            ) : (
                                                <ArrowUpRight size={18} />
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-gray-900">
                                                {transaction.description}
                                            </p>

                                            <div className="mt-1 flex items-center gap-2">
                                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-[7px] font-semibold text-amber-700">
                                                    {transaction.initials}
                                                </div>

                                                <span className="truncate text-[11px] text-gray-400">
                                                    {transaction.member}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right */}
                                    <div className="shrink-0 text-right">
                                        <p
                                            className={`
                        text-sm font-semibold
                        ${isIncome ? "text-emerald-600" : "text-red-500"}
                      `}
                                        >
                                            {isIncome ? "+" : "-"}
                                            {formatCurrency(transaction.amount)}
                                        </p>

                                        <p className="mt-1 text-[10px] text-gray-400">
                                            {transaction.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-medium text-gray-500">
                                        {transaction.category}
                                    </span>

                                    <button
                                        className="
                      flex h-7 w-7 items-center
                      justify-center rounded-lg
                      text-gray-300 hover:bg-gray-100
                      hover:text-gray-600
                    "
                                    >
                                        <MoreHorizontal size={16} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* =================================================
            DESKTOP TABLE
        ================================================== */}
                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[850px]">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                    Transaction
                                </th>

                                <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                    Member
                                </th>

                                <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                    Category
                                </th>

                                <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                    Date
                                </th>

                                <th className="px-6 py-4 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                    Amount
                                </th>

                                <th className="w-10 px-4" />
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTransactions.map((transaction) => {
                                const isIncome = transaction.type === "income";

                                return (
                                    <tr
                                        key={transaction.id}
                                        className="
                      group border-b border-gray-50
                      transition hover:bg-[#fafaf8]
                    "
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`
                            flex h-10 w-10
                            shrink-0 items-center
                            justify-center rounded-xl
                            ${
                                isIncome
                                    ? "bg-emerald-50 text-emerald-600"
                                    : "bg-red-50 text-red-500"
                            }
                          `}
                                                >
                                                    {isIncome ? (
                                                        <ArrowDownLeft
                                                            size={18}
                                                        />
                                                    ) : (
                                                        <ArrowUpRight
                                                            size={18}
                                                        />
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {
                                                            transaction.description
                                                        }
                                                    </p>

                                                    <p className="mt-0.5 text-[10px] text-gray-400">
                                                        TXN-
                                                        {transaction.id
                                                            .toString()
                                                            .padStart(5, "0")}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-[10px] font-semibold text-amber-700">
                                                    {transaction.initials}
                                                </div>

                                                <span className="text-sm font-medium text-gray-700">
                                                    {transaction.member}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[10px] font-medium text-gray-500">
                                                {transaction.category}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <CalendarDays
                                                    size={14}
                                                    className="text-gray-300"
                                                />

                                                {transaction.date}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <span
                                                className={`
                          text-sm font-semibold
                          ${isIncome ? "text-emerald-600" : "text-red-500"}
                        `}
                                            >
                                                {isIncome ? "+" : "-"}
                                                {formatCurrency(
                                                    transaction.amount,
                                                )}
                                            </span>
                                        </td>

                                        <td className="px-4">
                                            <button
                                                className="
                          flex h-8 w-8
                          items-center justify-center
                          rounded-lg text-gray-300
                          opacity-0 transition
                          hover:bg-gray-100
                          hover:text-gray-600
                          group-hover:opacity-100
                        "
                                            >
                                                <MoreHorizontal size={17} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* =================================================
            EMPTY STATE
        ================================================== */}
                {filteredTransactions.length === 0 && (
                    <div className="px-5 py-16 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                            <Search size={19} className="text-gray-400" />
                        </div>

                        <h3 className="text-sm font-medium text-gray-900">
                            No transactions found
                        </h3>

                        <p className="mt-1 text-xs text-gray-400">
                            Try changing your search or filter.
                        </p>
                    </div>
                )}

                {/* =================================================
            FOOTER
        ================================================== */}
                <div className="flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="text-[11px] text-gray-400 sm:text-xs">
                        Showing{" "}
                        <span className="font-medium text-gray-700">
                            {filteredTransactions.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-gray-700">
                            {transactions.length}
                        </span>{" "}
                        transactions
                    </p>

                    <div className="flex items-center gap-1">
                        <button
                            className="
                rounded-lg border border-gray-200
                px-2.5 py-1.5 text-[11px]
                text-gray-400 sm:px-3 sm:text-xs
              "
                        >
                            Previous
                        </button>

                        <button
                            className="
                rounded-lg bg-gray-900
                px-3 py-1.5 text-[11px]
                text-white sm:text-xs
              "
                        >
                            1
                        </button>

                        <button
                            className="
                rounded-lg border border-gray-200
                px-3 py-1.5 text-[11px]
                text-gray-600 hover:bg-gray-50
                sm:text-xs
              "
                        >
                            2
                        </button>

                        <button
                            className="
                rounded-lg border border-gray-200
                px-2.5 py-1.5 text-[11px]
                text-gray-600 hover:bg-gray-50
                sm:px-3 sm:text-xs
              "
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default TransactionPage;
